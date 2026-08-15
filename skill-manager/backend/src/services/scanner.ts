import fs from 'fs-extra'
import path from 'path'
import { config } from '../config'
import type { Skill, SkillDetail, SkillFile, Category, FileType } from '../../../shared/types'
import { CATEGORY_LABELS } from '../../../shared/types'

let skillsCache: Skill[] | null = null
let skillsCacheTime = 0
const SKILLS_CACHE_TTL = 5000

export function extractCategory(skillPath: string): string {
  const parts = skillPath.replace(/\\/g, '/').split('/')

  if (parts.length >= 2) {
    return parts[1].toLowerCase()
  }

  return 'other'
}

export function getCategoryLabel(category: string): string {
  if (category in CATEGORY_LABELS) {
    return CATEGORY_LABELS[category as Category]
  }
  return category.charAt(0).toUpperCase() + category.slice(1).replace(/-/g, ' ')
}

function getFileType(filename: string): FileType {
  const ext = path.extname(filename).toLowerCase()
  const basename = path.basename(filename)
  
  if (basename === 'SKILL.md') return 'skill-md'
  if (ext === '.md') return 'markdown'
  if (['.py', '.js', '.mjs', '.ts', '.tsx', '.jsx', '.sh', '.bash'].includes(ext)) return 'script'
  if (['.json', '.yaml', '.yml', '.toml', '.ini', '.env'].includes(ext)) return 'config'
  if (['.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf', '.eot'].includes(ext)) return 'binary'
  if (filename.includes('reference')) return 'reference'
  return 'other'
}

function isBinaryFile(filename: string): boolean {
  const binaryExtensions = ['.png', '.jpg', '.jpeg', '.gif', '.svg', '.ico', '.woff', '.woff2', '.ttf', '.eot', '.exe', '.zip', '.tar', '.gz']
  const ext = path.extname(filename).toLowerCase()
  return binaryExtensions.includes(ext)
}

export async function scanDirectory(dirPath: string, basePath?: string): Promise<SkillFile[]> {
  const files: SkillFile[] = []
  const base = basePath || dirPath
  
  try {
    const entries = await fs.readdir(dirPath, { withFileTypes: true })
    
    for (const entry of entries) {
      const fullPath = path.join(dirPath, entry.name)
      const relativePath = path.relative(base, fullPath)
      
      if (entry.isDirectory()) {
        const subFiles = await scanDirectory(fullPath, base)
        files.push(...subFiles)
      } else {
        const stat = await fs.stat(fullPath)
        files.push({
          name: entry.name,
          path: relativePath,
          fullPath,
          type: getFileType(entry.name),
          size: stat.size,
          modifiedTime: stat.mtime,
          isBinary: isBinaryFile(entry.name),
        })
      }
    }
  } catch (error) {
    console.error(`扫描目录失败 ${dirPath}:`, error)
  }
  
  return files
}

export async function scanSkillDirectory(skillPath: string): Promise<SkillDetail | null> {
  const fullPath = path.join(config.skillMainPath, skillPath)
  
  if (!await fs.pathExists(fullPath)) {
    return null
  }
  
  const files = await scanDirectory(fullPath)
  const directories = [...new Set(files.map(f => path.dirname(f.path)).filter(d => d !== '.'))]
  const totalSize = files.reduce((sum, f) => sum + f.size, 0)
  const lastModified = new Date(Math.max(...files.map(f => f.modifiedTime.getTime())))
  
  const skillMdPath = path.join(fullPath, 'SKILL.md')
  let skillMdContent = ''
  let skillMdMeta = { name: path.basename(skillPath), description: '' }
  
  if (await fs.pathExists(skillMdPath)) {
    skillMdContent = await fs.readFile(skillMdPath, 'utf-8')
    skillMdMeta = parseFrontmatter(skillMdContent)
  }
  
  const zipPath = path.join(config.inputZipPath, skillPath + '.zip')
  const hasZip = await fs.pathExists(zipPath)
  
  return {
    name: skillMdMeta.name || path.basename(skillPath),
    path: skillPath,
    fullPath,
    category: extractCategory(skillPath),
    description: skillMdMeta.description,
    hasZip,
    zipPath: hasZip ? zipPath : null,
    skillMdContent,
    skillMdMeta,
    files,
    directories,
    totalSize,
    lastModified,
  }
}

function parseFrontmatter(content: string): { name: string; description: string } {
  const frontmatterMatch = content.match(/^---\n([\s\S]*?)\n---/)
  if (!frontmatterMatch) {
    return { name: '', description: '' }
  }
  
  const frontmatter = frontmatterMatch[1]
  const nameMatch = frontmatter.match(/name:\s*(.+)/)
  const descMatch = frontmatter.match(/description:\s*(.+)/)
  
  return {
    name: nameMatch?.[1]?.trim() || '',
    description: descMatch?.[1]?.trim() || '',
  }
}

export async function scanSkillMain(): Promise<Skill[]> {
  const now = Date.now()
  if (skillsCache && now - skillsCacheTime < SKILLS_CACHE_TTL) {
    return skillsCache
  }

  const skills: Skill[] = []
  
  try {
    await scanDirectoryForSkills(config.skillMainPath, skills)
  } catch (error) {
    console.error('扫描 skill-main 失败:', error)
  }
  
  skillsCache = skills
  skillsCacheTime = now
  return skills
}

export function invalidateSkillsCache(): void {
  skillsCache = null
}

async function scanDirectoryForSkills(dirPath: string, skills: Skill[]): Promise<void> {
  const entries = await fs.readdir(dirPath, { withFileTypes: true })
  
  for (const entry of entries) {
    if (entry.name.startsWith('.')) continue
    
    const fullPath = path.join(dirPath, entry.name)
    
    if (entry.isDirectory()) {
      const skillMdPath = path.join(fullPath, 'SKILL.md')
      
      // 如果目录包含 SKILL.md，则视为技能包
      if (await fs.pathExists(skillMdPath)) {
        const relativePath = path.relative(config.skillMainPath, fullPath).replace(/\\/g, '/')
        
        const content = await fs.readFile(skillMdPath, 'utf-8')
        const meta = parseFrontmatter(content)
        
        const zipPath = path.join(config.inputZipPath, relativePath + '.zip')
        const hasZip = await fs.pathExists(zipPath)
        
        skills.push({
          name: meta.name || entry.name,
          path: relativePath,
          fullPath,
          category: extractCategory(relativePath),
          description: meta.description,
          hasZip,
          zipPath: hasZip ? zipPath : null,
        })
      } else {
        // 否则继续递归扫描子目录
        await scanDirectoryForSkills(fullPath, skills)
      }
    }
  }
}
