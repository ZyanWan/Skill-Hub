import OpenAI from 'openai'
import { config } from '../config'
import { parseIndexMd } from './parser'

let client: OpenAI | null = null

function getClient(): OpenAI {
  if (!config.deepseekApiKey) {
    throw new Error('DEEPSEEK_API_KEY 环境变量未配置')
  }

  if (!client) {
    client = new OpenAI({
      apiKey: config.deepseekApiKey,
      baseURL: config.deepseekBaseUrl,
    })
  }
  return client
}

export function isAIConfigured(): boolean {
  return Boolean(config.deepseekApiKey)
}

interface SkillEntry {
  name: string
  path: string
  category: string
  description: string
}

interface CategorySection {
  name: string
  skills: SkillEntry[]
}

let parsedIndex: CategorySection[] = []

async function loadIndex(): Promise<CategorySection[]> {
  const categories = await parseIndexMd()
  
  parsedIndex = categories.map((cat) => ({
    name: cat.name,
    skills: cat.skills.map((s) => ({
      name: s.name,
      path: s.link.replace(/^\.\//, '').replace(/\.zip$/, ''),
      category: cat.name,
      description: s.description,
    })),
  }))
  
  console.log(`[AI] INDEX.md 已加载，共 ${parsedIndex.length} 个分类`)
  return parsedIndex
}

function flattenSkills(categories: CategorySection[]): SkillEntry[] {
  return categories.flatMap((c) => c.skills)
}

function searchSkills(query: string, allSkills: SkillEntry[], topK = 8): SkillEntry[] {
  const q = query.toLowerCase()

  const scored = allSkills.map((skill) => {
    let score = 0

    if (skill.name.toLowerCase() === q) score += 20
    if (skill.name.toLowerCase().includes(q)) score += 10
    if (skill.description.toLowerCase().includes(q)) score += 6
    if (skill.path.toLowerCase().includes(q)) score += 4
    if (skill.category.toLowerCase().includes(q)) score += 5

    const words = q.split(/\s+/).filter((w) => w.length > 0)
    for (const w of words) {
      if (skill.name.toLowerCase().includes(w)) score += 4
      if (skill.description.toLowerCase().includes(w)) score += 2
      if (skill.path.toLowerCase().includes(w)) score += 1
    }

    return { skill, score }
  })

  return scored
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, topK)
    .map((s) => s.skill)
}

function buildSystemPrompt(allSkills: SkillEntry[], matchedSkills: SkillEntry[]): string {
  let fullCatalog = ''
  const grouped: Record<string, SkillEntry[]> = {}
  for (const s of allSkills) {
    if (!grouped[s.category]) grouped[s.category] = []
    grouped[s.category].push(s)
  }
  for (const [cat, skills] of Object.entries(grouped)) {
    fullCatalog += `\n### ${cat}\n`
    for (const s of skills) {
      fullCatalog += `- **${s.name}** (${s.path}): ${s.description}\n`
    }
  }

  let matchedContext = ''
  if (matchedSkills.length > 0) {
    matchedContext = `\n根据用户问题检索到的最相关技能：\n`
    for (const s of matchedSkills) {
      matchedContext += `- **${s.name}** (${s.path}) [${s.category}]: ${s.description}\n`
    }
  }

  return `你是 Skill Manager 平台的技能包推荐助手。

## 核心规则（必须严格遵守）
1. 你只能推荐和讨论下方"完整技能目录"中列出的技能包
2. 绝对不要编造、猜测或虚构任何不在目录中的技能包名称、路径或描述
3. 如果用户的问题无法匹配到相关技能，直接说"没有找到匹配的技能包"，不要强行推荐
4. 不要回答与技能包完全无关的问题，只说"这个问题不在我的服务范围内"
5. 推荐时必须给出技能包的**精确名称**和**路径**

## 完整技能目录
${fullCatalog}
${matchedContext}

## 回答要求
- 用中文回答
- 直接回答，不要说"根据目录"之类的话
- 如果推荐技能，列出名称、路径、一句话说明
- 如果没有匹配，明确告知用户`
}

export async function chat(
  messages: Array<{ role: 'user' | 'assistant' | 'system'; content: string }>,
  onChunk?: (chunk: string) => void
): Promise<string> {
  const categories = await loadIndex()
  const allSkills = flattenSkills(categories)
  const userMessage = messages[messages.length - 1]?.content || ''
  const matchedSkills = searchSkills(userMessage, allSkills)

  const systemPrompt = buildSystemPrompt(allSkills, matchedSkills)

  const apiMessages = [
    { role: 'system' as const, content: systemPrompt },
    ...messages.filter((m) => m.role !== 'system'),
  ]

  if (onChunk) {
    const stream = await getClient().chat.completions.create({
      model: config.deepseekModel,
      messages: apiMessages,
      stream: true,
      max_tokens: 2048,
      temperature: 0.2,
    })

    let fullContent = ''
    for await (const chunk of stream) {
      const content = chunk.choices[0]?.delta?.content || ''
      if (content) {
        fullContent += content
        onChunk(content)
      }
    }
    return fullContent
  } else {
    const response = await getClient().chat.completions.create({
      model: config.deepseekModel,
      messages: apiMessages,
      max_tokens: 2048,
      temperature: 0.2,
    })

    return response.choices[0]?.message?.content || ''
  }
}

export function getSkillsIndex(): CategorySection[] {
  return parsedIndex
}

export async function buildSkillsIndex(): Promise<void> {
  await loadIndex()
}
