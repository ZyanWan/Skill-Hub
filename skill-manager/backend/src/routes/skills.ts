import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import fs from 'fs-extra'
import path from 'path'
import { scanSkillMain, scanSkillDirectory, scanDirectory, invalidateSkillsCache, getCategoryLabel } from '../services/scanner'
import { checkSyncStatus } from '../services/syncer'
import { removeSkillFromIndex, updateSkillPathInIndex } from '../services/parser'
import { config, isSafePath } from '../config'
import type { SyncStatus } from '../../../shared/types'

export async function skillsRoutes(fastify: FastifyInstance) {
  fastify.get('/skills', async (request: FastifyRequest<{
    Querystring: {
      category?: string
      search?: string
      syncStatus?: SyncStatus
      hasZip?: string
    }
  }>, reply: FastifyReply) => {
    try {
      const { category, search, syncStatus, hasZip } = request.query

      let skills = await scanSkillMain()

      // 获取同步状态
      const syncStatuses = await Promise.all(
        skills.map(skill => checkSyncStatus(skill.path))
      )
      const syncStatusMap = new Map(
        syncStatuses.map(status => [status.skillPath, status])
      )

      if (category) {
        skills = skills.filter(s => s.category === category)
      }

      if (search) {
        const query = search.toLowerCase()
        skills = skills.filter(
          s => s.name.toLowerCase().includes(query) || s.description.toLowerCase().includes(query)
        )
      }

      if (syncStatus) {
        skills = skills.filter(s => {
          const status = syncStatusMap.get(s.path)
          return status?.status === syncStatus
        })
      }

      if (hasZip !== undefined) {
        const hasZipBool = hasZip === 'true'
        skills = skills.filter(s => s.hasZip === hasZipBool)
      }

      const categoryMap = new Map<string, number>()
      for (const skill of skills) {
        const count = categoryMap.get(skill.category) || 0
        categoryMap.set(skill.category, count + 1)
      }
      const categories = Array.from(categoryMap.entries()).map(([name, count]) => ({
        name,
        label: getCategoryLabel(name),
        count,
      }))

      return {
        total: skills.length,
        skills,
        categories,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '获取技能列表失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.get('/skills/:path', async (request: FastifyRequest<{
    Params: { path: string }
  }>, reply: FastifyReply) => {
    try {
      const skillPath = decodeURIComponent(request.params.path)
      const detail = await scanSkillDirectory(skillPath)

      if (!detail) {
        reply.code(404).send({
          error: {
            code: 'SKILL_NOT_FOUND',
            message: '技能不存在',
            details: `路径 '${skillPath}' 未找到`,
          },
          statusCode: 404,
        })
        return
      }

      const syncStatus = await checkSyncStatus(skillPath)

      return {
        skill: detail,
        syncStatus,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '获取技能详情失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.get('/skills/:path/files', async (request: FastifyRequest<{
    Params: { path: string }
  }>, reply: FastifyReply) => {
    try {
      const skillPath = decodeURIComponent(request.params.path)
      const fullPath = path.join(config.skillMainPath, skillPath)

      if (!await fs.pathExists(fullPath)) {
        reply.code(404).send({
          error: {
            code: 'SKILL_NOT_FOUND',
            message: '技能不存在',
          },
          statusCode: 404,
        })
        return
      }

      const files = await scanDirectory(fullPath)
      const directories = [...new Set(files.map(f => path.dirname(f.path)).filter(d => d !== '.'))]
      const totalSize = files.reduce((sum, f) => sum + f.size, 0)

      return {
        files,
        directories,
        totalSize,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '获取文件列表失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.get('/skills/:skillPath/file/:filePath', async (request: FastifyRequest<{
    Params: { skillPath: string; filePath: string }
  }>, reply: FastifyReply) => {
    try {
      const skillPath = decodeURIComponent(request.params.skillPath)
      const filePath = decodeURIComponent(request.params.filePath)
      const fullPath = path.join(config.skillMainPath, skillPath, filePath)

      if (!isSafePath(config.skillMainPath, path.join(skillPath, filePath))) {
        reply.code(400).send({
          error: { code: 'INVALID_PATH', message: '路径不合法' },
          statusCode: 400,
        })
        return
      }

      if (!await fs.pathExists(fullPath)) {
        reply.code(404).send({
          error: {
            code: 'FILE_NOT_FOUND',
            message: '文件不存在',
          },
          statusCode: 404,
        })
        return
      }

      const stat = await fs.stat(fullPath)
      const ext = path.extname(filePath).toLowerCase()
      const binaryExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf', '.eot']
      const isBinary = binaryExtensions.includes(ext)

      if (isBinary) {
        return {
          content: '',
          contentType: 'binary',
          size: stat.size,
        }
      }

      const content = await fs.readFile(fullPath, 'utf-8')

      let contentType: 'markdown' | 'code' | 'text' | 'binary' = 'text'
      let language: string | undefined

      if (ext === '.md') {
        contentType = 'markdown'
      } else if (['.ts', '.tsx', '.js', '.jsx', '.py', '.sh', '.json', '.yaml', '.yml'].includes(ext)) {
        contentType = 'code'
        const langMap: Record<string, string> = {
          '.ts': 'typescript',
          '.tsx': 'typescript',
          '.js': 'javascript',
          '.jsx': 'javascript',
          '.py': 'python',
          '.sh': 'bash',
          '.json': 'json',
          '.yaml': 'yaml',
          '.yml': 'yaml',
        }
        language = langMap[ext]
      }

      return {
        content,
        contentType,
        language,
        size: stat.size,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '获取文件内容失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.delete('/skills/:path', async (request: FastifyRequest<{
    Params: { path: string }
    Querystring: { deleteZip?: string; updateIndex?: string }
  }>, reply: FastifyReply) => {
    try {
      const skillPath = decodeURIComponent(request.params.path)
      const deleteZip = request.query.deleteZip !== 'false'
      const updateIndex = request.query.updateIndex !== 'false'

      if (!isSafePath(config.skillMainPath, skillPath)) {
        reply.code(400).send({
          error: { code: 'INVALID_PATH', message: '路径不合法' },
          statusCode: 400,
        })
        return
      }

      const deletedFiles: string[] = []
      const skillFullPath = path.join(config.skillMainPath, skillPath)
      const timestamp = new Date().toISOString().replace(/[:.]/g, '-')
      const trashDir = path.join(config.trashPath, `${path.basename(skillPath)}_${timestamp}`)

      if (await fs.pathExists(skillFullPath)) {
        const files = await fs.readdir(skillFullPath)
        deletedFiles.push(...files.map(f => path.join(skillPath, f)))
        await fs.ensureDir(path.dirname(trashDir))
        await fs.move(skillFullPath, trashDir)
      }

      let deletedZip = false
      if (deleteZip) {
        const zipPath = path.join(config.inputZipPath, skillPath + '.zip')
        if (await fs.pathExists(zipPath)) {
          const trashZipDir = path.join(config.trashPath, 'zips')
          await fs.ensureDir(trashZipDir)
          const zipTrashPath = path.join(trashZipDir, `${path.basename(skillPath)}_${timestamp}.zip`)
          await fs.move(zipPath, zipTrashPath)
          deletedZip = true
        }
      }

      let indexUpdated = false
      if (updateIndex) {
        const result = await removeSkillFromIndex(skillPath)
        indexUpdated = result.success
      }

      invalidateSkillsCache()

      return {
        success: true,
        deletedFiles,
        deletedZip,
        indexUpdated,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'DELETE_FAILED',
          message: '删除技能失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.patch('/skills/:path', async (request: FastifyRequest<{
    Params: { path: string }
    Body: {
      action: 'move' | 'rename'
      newPath?: string
      newName?: string
      updateZip?: boolean
      updateIndex?: boolean
    }
  }>, reply: FastifyReply) => {
    try {
      const oldPath = decodeURIComponent(request.params.path)
      const { action, newPath, newName, updateZip, updateIndex } = request.body

      if (!isSafePath(config.skillMainPath, oldPath)) {
        reply.code(400).send({
          error: { code: 'INVALID_PATH', message: '路径不合法' },
          statusCode: 400,
        })
        return
      }

      const oldFullPath = path.join(config.skillMainPath, oldPath)
      let targetPath: string

      if (action === 'rename' && newName) {
        targetPath = path.join(path.dirname(oldPath), newName)
      } else if (action === 'move' && newPath) {
        targetPath = newPath
      } else {
        reply.code(400).send({
          error: {
            code: 'PATH_INVALID',
            message: '请求参数无效',
          },
          statusCode: 400,
        })
        return
      }

      const newFullPath = path.join(config.skillMainPath, targetPath)

      if (await fs.pathExists(newFullPath)) {
        reply.code(400).send({
          error: {
            code: 'TARGET_EXISTS',
            message: '目标路径已存在',
          },
          statusCode: 400,
        })
        return
      }

      await fs.ensureDir(path.dirname(newFullPath))
      await fs.move(oldFullPath, newFullPath)

      let zipUpdated = false
      if (updateZip) {
        const oldZipPath = path.join(config.inputZipPath, oldPath + '.zip')
        const newZipPath = path.join(config.inputZipPath, targetPath + '.zip')
        if (await fs.pathExists(oldZipPath)) {
          await fs.ensureDir(path.dirname(newZipPath))
          await fs.move(oldZipPath, newZipPath)
          zipUpdated = true
        }
      }

      let indexUpdated = false
      if (updateIndex) {
        const result = await updateSkillPathInIndex(oldPath, targetPath)
        indexUpdated = result.success
      }

      invalidateSkillsCache()

      return {
        success: true,
        oldPath,
        newPath: targetPath,
        zipUpdated,
        indexUpdated,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'MOVE_FAILED',
          message: '移动/重命名技能失败',
        },
        statusCode: 500,
      })
    }
  })
}
