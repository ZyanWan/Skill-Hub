import { fetchApi } from './client'

export interface ChatMessage {
  role: 'user' | 'assistant' | 'system'
  content: string
}

export interface SkillIndexItem {
  name: string
  path: string
  category: string
  description: string
  keywords: string[]
}

export const aiApi = {
  async getSkillsIndex(): Promise<{ skills: SkillIndexItem[]; total: number }> {
    return fetchApi('/ai/skills-index')
  },

  async chat(messages: ChatMessage[]): Promise<{ content: string }> {
    return fetchApi('/ai/chat', {
      method: 'POST',
      body: JSON.stringify({ messages, stream: false }),
    })
  },

  async chatStream(
    messages: ChatMessage[],
    onChunk: (chunk: string) => void,
    onDone: (fullContent: string) => void
  ): Promise<void> {
    const response = await fetch('/api/ai/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ messages, stream: true }),
    })

    if (!response.ok) {
      throw new Error('AI 请求失败')
    }

    const reader = response.body?.getReader()
    if (!reader) throw new Error('无法读取响应流')

    const decoder = new TextDecoder()
    let buffer = ''

    while (true) {
      const { done, value } = await reader.read()
      if (done) break

      buffer += decoder.decode(value, { stream: true })
      const lines = buffer.split('\n')
      buffer = lines.pop() || ''

      for (const line of lines) {
        if (line.startsWith('data: ')) {
          try {
            const data = JSON.parse(line.slice(6))
            if (data.error) {
              onChunk(`\n\n⚠️ ${data.error}`)
              onDone('')
            } else if (data.done) {
              onDone(data.fullContent)
            } else if (data.content) {
              onChunk(data.content)
            }
          } catch {
            // skip invalid JSON
          }
        }
      }
    }
  },

  async rebuildIndex(): Promise<{ success: boolean; total: number }> {
    return fetchApi('/ai/rebuild-index', { method: 'POST' })
  },
}
