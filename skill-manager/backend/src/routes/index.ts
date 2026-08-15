import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { parseIndexMd, addSkillToIndex, removeSkillFromIndex } from '../services/parser'
import type { IndexEntry } from '../../../shared/types'

export async function indexRoutes(fastify: FastifyInstance) {
  fastify.get('/index', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const categories = await parseIndexMd()
      return {
        categories,
        total: categories.reduce((sum, cat) => sum + cat.skills.length, 0),
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INDEX_PARSE_ERROR',
          message: '解析 INDEX.md 失败',
        },
        statusCode: 500,
      })
    }
  })

  fastify.post('/index/update', async (request: FastifyRequest<{
    Body: {
      action: 'add' | 'remove' | 'update'
      skill?: IndexEntry
      removePath?: string
      category?: string
    }
  }>, reply: FastifyReply) => {
    try {
      const { action, skill, removePath, category } = request.body

      if (action === 'add' && skill && category) {
        const result = await addSkillToIndex(skill, category)
        return result
      }

      if (action === 'remove' && removePath) {
        const result = await removeSkillFromIndex(removePath)
        return result
      }

      reply.code(400).send({
        error: {
          code: 'PATH_INVALID',
          message: '请求参数无效',
        },
        statusCode: 400,
      })
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: {
          code: 'INDEX_PARSE_ERROR',
          message: '更新 INDEX.md 失败',
        },
        statusCode: 500,
      })
    }
  })
}
