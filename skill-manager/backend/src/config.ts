import path from 'path'
import { fileURLToPath } from 'url'
import dotenv from 'dotenv'

const __filename = fileURLToPath(import.meta.url)
const __dirname = path.dirname(__filename)
const skillManagerPath = path.resolve(__dirname, '../..')
const repositoryPath = path.resolve(skillManagerPath, '..')
const skillMainPath = path.join(repositoryPath, 'skill-main')

dotenv.config({ path: path.join(skillManagerPath, '.env'), quiet: true })

export const config = {
  skillMainPath,
  inputZipPath: path.join(repositoryPath, 'input-zip'),
  trashPath: path.join(repositoryPath, '.trash'),
  indexPath: path.join(skillMainPath, 'INDEX.md'),
  port: 3000,
  host: 'localhost',

  // Deepseek AI 配置
  deepseekApiKey: process.env.DEEPSEEK_API_KEY?.trim() || '',
  deepseekBaseUrl: 'https://api.deepseek.com',
  deepseekModel: 'deepseek-v4-flash',
}

export type Config = typeof config

export function isSafePath(basePath: string, targetPath: string): boolean {
  const resolvedBase = path.resolve(basePath)
  const resolvedTarget = path.resolve(basePath, targetPath)
  return resolvedTarget.startsWith(resolvedBase + path.sep) || resolvedTarget === resolvedBase
}
