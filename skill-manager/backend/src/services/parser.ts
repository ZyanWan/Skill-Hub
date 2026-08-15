import fs from 'fs-extra'
import { config } from '../config'
import type { IndexEntry, IndexCategory, UpdateIndexResponse } from '../../../shared/types'

function slugify(text: string): string {
  return text
    .toLowerCase()
    .replace(/[^\w\s-]/g, '')
    .replace(/\s+/g, '-')
    .replace(/-+/g, '-')
    .trim()
}

export async function parseIndexMd(): Promise<IndexCategory[]> {
  const content = await fs.readFile(config.indexPath, 'utf-8')
  const lines = content.split('\n')

  const categories: IndexCategory[] = []
  let currentCategory: IndexCategory | null = null
  let inTable = false

  for (let i = 0; i < lines.length; i++) {
    const line = lines[i]

    if (line.startsWith('## ')) {
      const categoryName = line.replace('## ', '').trim()
      if (categoryName && categoryName !== 'Search') {
        currentCategory = {
          name: categoryName,
          slug: slugify(categoryName),
          description: '',
          skills: [],
        }
        categories.push(currentCategory)
        inTable = false
      }
    }

    if (line.startsWith('| Skill') && currentCategory) {
      inTable = true
      continue
    }

    if (inTable && line.match(/^\|[-:]+\|[-:]+\|/)) {
      continue
    }

    if (inTable && line.startsWith('|') && currentCategory) {
      const match = line.match(/\|\s*\[([^\]]+)\]\(([^)]+)\)\s*\|\s*([^|]+)\s*\|/)
      if (match) {
        currentCategory.skills.push({
          name: match[1],
          link: match[2],
          description: match[3].trim(),
          category: currentCategory.name,
          lineNumber: i,
        })
      }
    }

    if (inTable && !line.startsWith('|') && line.trim() !== '') {
      inTable = false
    }
  }

  return categories
}

export async function addSkillToIndex(
  skill: IndexEntry,
  category: string
): Promise<UpdateIndexResponse> {
  const backupPath = config.indexPath + '.backup'

  try {
    await fs.copy(config.indexPath, backupPath)

    const content = await fs.readFile(config.indexPath, 'utf-8')
    const lines = content.split('\n')

    let targetLine = -1
    let foundCategory = false
    let categoryStartLine = -1

    for (let i = 0; i < lines.length; i++) {
      if (lines[i].startsWith(`## ${category}`)) {
        foundCategory = true
        categoryStartLine = i
      }

      if (foundCategory && lines[i].startsWith('|') && !lines[i].includes('Skill') && !lines[i].match(/^\|[-:]+/)) {
        targetLine = i
      }

      if (foundCategory && !lines[i].startsWith('|') && lines[i].trim() !== '' && targetLine > 0 && i > categoryStartLine + 3) {
        break
      }
    }

    const newLine = `| [${skill.name}](${skill.link}) | ${skill.description} |`

    if (targetLine > 0) {
      lines.splice(targetLine + 1, 0, newLine)
    } else if (foundCategory) {
      for (let i = categoryStartLine; i < lines.length; i++) {
        if (lines[i].match(/^\|[-:]+\|[-:]+\|/)) {
          lines.splice(i + 1, 0, newLine)
          break
        }
      }
    }

    await fs.writeFile(config.indexPath, lines.join('\n'))

    return {
      success: true,
      indexPath: config.indexPath,
      backupPath,
      error: undefined,
    }
  } catch (error) {
    await fs.copy(backupPath, config.indexPath)
    return {
      success: false,
      indexPath: config.indexPath,
      backupPath,
      error: error instanceof Error ? error.message : '更新 INDEX.md 失败',
    }
  }
}

export async function removeSkillFromIndex(skillPath: string): Promise<UpdateIndexResponse> {
  const backupPath = config.indexPath + '.backup'

  try {
    await fs.copy(config.indexPath, backupPath)

    const content = await fs.readFile(config.indexPath, 'utf-8')
    const lines = content.split('\n')

    const skillName = skillPath.split('/').pop() || ''
    const newLines = lines.filter((line) => {
      if (line.includes(`[${skillName}]`)) {
        return false
      }
      return true
    })

    await fs.writeFile(config.indexPath, newLines.join('\n'))

    return {
      success: true,
      indexPath: config.indexPath,
      backupPath,
      error: undefined,
    }
  } catch (error) {
    await fs.copy(backupPath, config.indexPath)
    return {
      success: false,
      indexPath: config.indexPath,
      backupPath,
      error: error instanceof Error ? error.message : '从 INDEX.md 删除失败',
    }
  }
}

export async function updateSkillPathInIndex(
  oldPath: string,
  newPath: string
): Promise<UpdateIndexResponse> {
  const backupPath = config.indexPath + '.backup'

  try {
    await fs.copy(config.indexPath, backupPath)

    const content = await fs.readFile(config.indexPath, 'utf-8')
    const oldName = oldPath.split('/').pop() || ''
    const newName = newPath.split('/').pop() || ''
    const oldLink = `./${oldPath}.zip`
    const newLink = `./${newPath}.zip`

    let newContent = content
    if (oldName !== newName) {
      newContent = newContent.replace(new RegExp(`\\[${oldName}\\]`, 'g'), `[${newName}]`)
    }
    newContent = newContent.replace(new RegExp(oldLink.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'g'), newLink)

    await fs.writeFile(config.indexPath, newContent)

    return {
      success: true,
      indexPath: config.indexPath,
      backupPath,
      error: undefined,
    }
  } catch (error) {
    await fs.copy(backupPath, config.indexPath)
    return {
      success: false,
      indexPath: config.indexPath,
      backupPath,
      error: error instanceof Error ? error.message : '更新 INDEX.md 路径失败',
    }
  }
}
