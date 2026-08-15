import { create } from 'zustand'
import { aiApi, type ChatMessage } from '@/api/ai'

interface Message {
  id: string
  role: 'user' | 'assistant' | 'system'
  content: string
  timestamp: Date
}

interface ChatState {
  messages: Message[]
  isOpen: boolean
  isStreaming: boolean

  toggleChat: () => void
  openChat: () => void
  closeChat: () => void
  sendMessage: (content: string) => Promise<void>
  clearMessages: () => void
}

let messageIdCounter = 0
function generateId(): string {
  return `msg-${++messageIdCounter}-${Date.now()}`
}

export const useChatStore = create<ChatState>((set, get) => ({
  messages: [
    {
      id: 'welcome',
      role: 'assistant',
      content: '你好！我是 Skill Manager AI 助手。\n\n你可以问我关于各种技能包的问题，比如：\n- "有哪些处理 Word 文档的技能？"\n- "帮我找一个做 SEO 的工具"\n- "如何使用 PDF 处理功能？"\n\n我会根据你的需求推荐最合适的技能包。',
      timestamp: new Date(),
    },
  ],
  isOpen: false,
  isStreaming: false,

  toggleChat: () => set((s) => ({ isOpen: !s.isOpen })),
  openChat: () => set({ isOpen: true }),
  closeChat: () => set({ isOpen: false }),

  sendMessage: async (content: string) => {
    const userMessage: Message = {
      id: generateId(),
      role: 'user',
      content,
      timestamp: new Date(),
    }

    const assistantMessage: Message = {
      id: generateId(),
      role: 'assistant',
      content: '',
      timestamp: new Date(),
    }

    set((s) => ({
      messages: [...s.messages, userMessage, assistantMessage],
      isStreaming: true,
    }))

    const chatHistory: ChatMessage[] = get()
      .messages.filter((m) => m.id !== 'welcome')
      .slice(-10)
      .map((m) => ({ role: m.role, content: m.content }))

    try {
      await aiApi.chatStream(
        chatHistory,
        (chunk) => {
          set((s) => ({
            messages: s.messages.map((m) =>
              m.id === assistantMessage.id
                ? { ...m, content: m.content + chunk }
                : m
            ),
          }))
        },
        () => {
          set({ isStreaming: false })
        }
      )
    } catch (error) {
      console.error('AI 聊天失败:', error)
      set((s) => ({
        messages: s.messages.map((m) =>
          m.id === assistantMessage.id
            ? { ...m, content: '抱歉，AI 服务暂时不可用，请稍后重试。' }
            : m
        ),
        isStreaming: false,
      }))
    }
  },

  clearMessages: () =>
    set({
      messages: [
        {
          id: 'welcome',
          role: 'assistant',
          content: '对话已清空。有什么关于技能包的问题可以继续问我！',
          timestamp: new Date(),
        },
      ],
    }),
}))
