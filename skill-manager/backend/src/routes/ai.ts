import { FastifyInstance, FastifyRequest, FastifyReply } from 'fastify'
import { chat, getSkillsIndex, buildSkillsIndex, isAIConfigured } from '../services/ai'

export async function aiRoutes(fastify: FastifyInstance) {
  fastify.get('/ai/skills-index', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      const index = getSkillsIndex()
      return { skills: index, total: index.length }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: { code: 'INTERNAL_ERROR', message: '获取技能索引失败' },
        statusCode: 500,
      })
    }
  })

  fastify.post('/ai/chat', async (request: FastifyRequest<{
    Body: {
      messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>
      stream?: boolean
    }
  }>, reply: FastifyReply) => {
    try {
      const { messages, stream = false } = request.body

      if (!messages || messages.length === 0) {
        reply.code(400).send({
          error: { code: 'MISSING_MESSAGES', message: '消息不能为空' },
          statusCode: 400,
        })
        return
      }

      if (!isAIConfigured()) {
        reply.code(503).send({
          error: {
            code: 'AI_NOT_CONFIGURED',
            message: 'AI 服务未配置，请先设置 DEEPSEEK_API_KEY 环境变量',
          },
          statusCode: 503,
        })
        return
      }

      if (stream) {
        reply.raw.setHeader('Content-Type', 'text/event-stream')
        reply.raw.setHeader('Cache-Control', 'no-cache')
        reply.raw.setHeader('Connection', 'keep-alive')
        reply.raw.setHeader('X-Accel-Buffering', 'no')

        try {
          const result = await chat(messages, (chunk) => {
            reply.raw.write(`data: ${JSON.stringify({ content: chunk })}\n\n`)
          })

          reply.raw.write(`data: ${JSON.stringify({ done: true, fullContent: result })}\n\n`)
          reply.raw.end()
        } catch (streamError) {
          fastify.log.error(streamError)
          reply.raw.write(`data: ${JSON.stringify({ error: 'AI 服务暂时不可用，请稍后重试' })}\n\n`)
          reply.raw.end()
        }
      } else {
        const result = await chat(messages)
        return { content: result }
      }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: { code: 'AI_ERROR', message: 'AI 服务暂时不可用，请稍后重试' },
        statusCode: 500,
      })
    }
  })

  fastify.post('/ai/rebuild-index', async (request: FastifyRequest, reply: FastifyReply) => {
    try {
      await buildSkillsIndex()
      const index = getSkillsIndex()
      return { success: true, total: index.length }
    } catch (error) {
      fastify.log.error(error)
      reply.code(500).send({
        error: { code: 'REBUILD_FAILED', message: '重建索引失败' },
        statusCode: 500,
      })
    }
  })
}
