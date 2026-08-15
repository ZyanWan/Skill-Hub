import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { syncSkill, batchSync } from '../services/zipper'
import { getSyncStatusSummary, getAllSyncStatus } from '../services/syncer'
import { scanSkillMain } from '../services/scanner'
import type { SyncStatus } from '../../../shared/types'

export async function syncRoutes(fastify: FastifyInstance) {
  fastify.post('/sync', async (request: FastifyRequest<{
    Body: {
      path: string
      force?: boolean
    }
  }>, reply: FastifyReply) => {
    try {
      const { path: skillPath, force } = request.body

      if (!skillPath) {
        reply.code(400).send({
          error: {
            code: 'PATH_INVALID',
            message: '技能路径不能为空',
          },
          statusCode: 400,
        })
        return
      }

      const result = await syncSkill(skillPath, force)

      if (!result.success) {
        reply.code(500).send({
          error: {
            code: 'SYNC_FAILED',
            message: '同步失败',
            details: result.error,
          },
          statusCode: 500,
        })
        return
      }

      return result
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'SYNC_FAILED',
          message: '同步失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.post('/sync/batch', async (request: FastifyRequest<{
    Body: {
      paths?: string[]
      status?: SyncStatus
      force?: boolean
    }
  }>, reply: FastifyReply) => {
    try {
      const { paths, status, force } = request.body

      let targetPaths: string[] = []

      if (paths && paths.length > 0) {
        targetPaths = paths
      } else if (status) {
        const skills = await scanSkillMain()
        const syncStates = await getAllSyncStatus(skills.map(s => s.path))
        targetPaths = Object.values(syncStates)
          .filter(s => s.status === status)
          .map(s => s.skillPath)
      }

      if (targetPaths.length === 0) {
        return {
          total: 0,
          success: 0,
          failed: 0,
          results: [],
        }
      }

      const result = await batchSync(targetPaths, force)
      return result
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'SYNC_FAILED',
          message: '批量同步失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.get('/sync/status', async (request: FastifyRequest<{
    Querystring: {
      status?: SyncStatus
    }
  }>, reply: FastifyReply) => {
    try {
      const skills = await scanSkillMain()
      const skillPaths = skills.map(s => s.path)
      const statusSummary = await getSyncStatusSummary(skillPaths)

      return statusSummary
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '获取同步状态失败',
        },
        statusCode: 500,
      })
    }
  })
}
