import Fastify from 'fastify'
import cors from '@fastify/cors'
import staticPlugin from '@fastify/static'
import path from 'path'
import { fileURLToPath } from 'url'
import { config } from './config'
import { skillsRoutes } from './routes/skills'
import { syncRoutes } from './routes/sync'
import { indexRoutes } from './routes/index'
import { searchRoutes } from './routes/search'
import { aiRoutes } from './routes/ai'
import { buildSkillsIndex } from './services/ai'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)

const fastify = Fastify({
  logger: true,
  bodyLimit: 5 * 1024 * 1024,
})

await fastify.register(cors, {
  origin: ['http://localhost:5173', 'http://localhost:3000'],
})

const frontendDistPath = path.join(__dirname, '../../frontend/dist')

try {
  await fastify.register(staticPlugin, {
    root: frontendDistPath,
    prefix: '/',
  })
} catch (error) {
  fastify.log.info('Frontend dist not found, API-only mode')
}

fastify.register(skillsRoutes, { prefix: '/api' })
fastify.register(syncRoutes, { prefix: '/api' })
fastify.register(indexRoutes, { prefix: '/api' })
fastify.register(searchRoutes, { prefix: '/api' })
fastify.register(aiRoutes, { prefix: '/api' })

fastify.get('/api/health', async () => {
  return { status: 'ok', timestamp: new Date().toISOString() }
})

fastify.setNotFoundHandler(async (request, reply) => {
  if (request.url.startsWith('/api')) {
    reply.code(404).send({
      error: {
        code: 'NOT_FOUND',
        message: '接口不存在',
      },
      statusCode: 404,
    })
  }
})

const start = async () => {
  try {
    await buildSkillsIndex()
    await fastify.listen({ port: config.port, host: config.host })
    fastify.log.info(`服务器启动于 http://${config.host}:${config.port}`)
  } catch (err) {
    fastify.log.error(err)
    process.exit(1)
  }
}

start()
