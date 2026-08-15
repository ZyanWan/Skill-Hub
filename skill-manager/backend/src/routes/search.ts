import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import fs from 'fs-extra'
import path from 'path'
import { scanSkillMain, getCategoryLabel } from '../services/scanner'
import { config } from '../config'

export async function searchRoutes(fastify: FastifyInstance) {
  fastify.get('/categories', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const skills = await scanSkillMain()

      const categoryMap = new Map<string, number>()
      skills.forEach(skill => {
        const count = categoryMap.get(skill.category) || 0
        categoryMap.set(skill.category, count + 1)
      })

      const categories = Array.from(categoryMap.entries()).map(([name, count]) => ({
        id: name,
        label: getCategoryLabel(name),
        path: name,
        count,
      }))

      return {
        categories,
        total: skills.length,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '获取分类列表失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.get('/search', async (request: FastifyRequest<{
    Querystring: {
      q: string
      scope?: 'name' | 'description' | 'content' | 'all'
      category?: string
    }
  }>, reply: FastifyReply) => {
    try {
      const { q, scope = 'all', category } = request.query

      if (!q) {
        reply.code(400).send({
          error: {
            code: 'PATH_INVALID',
            message: '搜索关键词不能为空',
          },
          statusCode: 400,
        })
        return
      }

      let skills = await scanSkillMain()

      if (category) {
        skills = skills.filter(s => s.category === category)
      }

      const query = q.toLowerCase()
      const results: {
        skill: typeof skills[0]
        matches: { field: string; snippet: string; lineNumber?: number }[]
      }[] = []

      for (const skill of skills) {
        const matches: { field: string; snippet: string; lineNumber?: number }[] = []

        if (scope === 'name' || scope === 'all') {
          if (skill.name.toLowerCase().includes(query)) {
            matches.push({
              field: 'name',
              snippet: skill.name,
            })
          }
        }

        if (scope === 'description' || scope === 'all') {
          if (skill.description.toLowerCase().includes(query)) {
            const idx = skill.description.toLowerCase().indexOf(query)
            const start = Math.max(0, idx - 30)
            const end = Math.min(skill.description.length, idx + query.length + 30)
            const snippet = (start > 0 ? '...' : '') +
              skill.description.slice(start, end) +
              (end < skill.description.length ? '...' : '')
            matches.push({
              field: 'description',
              snippet,
            })
          }
        }

        if (scope === 'content' || scope === 'all') {
          const skillMdPath = path.join(config.skillMainPath, skill.path, 'SKILL.md')
          if (await fs.pathExists(skillMdPath)) {
            const content = await fs.readFile(skillMdPath, 'utf-8')
            const lines = content.split('\n')

            for (let i = 0; i < lines.length; i++) {
              if (lines[i].toLowerCase().includes(query)) {
                const start = Math.max(0, i - 1)
                const end = Math.min(lines.length, i + 2)
                const snippet = lines.slice(start, end).join('\n')
                matches.push({
                  field: 'content',
                  snippet,
                  lineNumber: i + 1,
                })
              }
            }
          }
        }

        if (matches.length > 0) {
          results.push({ skill, matches })
        }
      }

      return {
        query: q,
        total: results.length,
        results,
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INTERNAL_ERROR',
          message: '搜索失败',
        },
        statusCode: 500,
      })
    }
  })
}
