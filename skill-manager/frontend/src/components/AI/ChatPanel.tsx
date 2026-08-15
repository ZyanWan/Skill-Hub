import { useState, useRef, useEffect } from 'react'
import { Send, Loader2, Trash2 } from 'lucide-react'
import { useChatStore } from '@/stores/chatStore'
import { ChatMessage } from './ChatMessage'
import { ScrollArea } from '../ui/ScrollArea'

const SUGGESTIONS = [
  '有哪些处理文档的技能？',
  '帮我找做 SEO 的工具',
  '如何处理 PDF 文件？',
]

export function ChatPanel() {
  const { messages, isStreaming, sendMessage, clearMessages } = useChatStore()
  const [input, setInput] = useState('')
  const messagesEndRef = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLTextAreaElement>(null)

  useEffect(() => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' })
  }, [messages])

  useEffect(() => {
    inputRef.current?.focus()
  }, [])

  const handleSend = () => {
    const trimmed = input.trim()
    if (!trimmed || isStreaming) return
    sendMessage(trimmed)
    setInput('')
  }

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault()
      handleSend()
    }
  }

  const handleClearMessages = () => {
    if (isStreaming) return
    if (messages.length <= 1) return
    clearMessages()
  }

  const handleSuggestion = (text: string) => {
    if (isStreaming) return
    sendMessage(text)
  }

  return (
    <div className="flex flex-col h-full">
      <ScrollArea className="flex-1">
        <div className="py-2">
          {messages.map((msg) => (
            <ChatMessage key={msg.id} role={msg.role} content={msg.content} />
          ))}
          <div ref={messagesEndRef} />
        </div>
      </ScrollArea>

      {messages.length <= 1 && (
        <div className="px-4 pb-2">
          <p className="text-xs text-muted-foreground mb-2">试试问：</p>
          <div className="flex flex-wrap gap-2">
            {SUGGESTIONS.map((s) => (
              <button
                key={s}
                onClick={() => handleSuggestion(s)}
                disabled={isStreaming}
                className="text-xs px-3 py-1.5 rounded-full border border-border hover:bg-muted disabled:opacity-50 transition-colors"
              >
                {s}
              </button>
            ))}
          </div>
        </div>
      )}

      <div className="px-3 pb-3 pt-1">
        <div className="flex items-end gap-2 bg-muted rounded-lg px-3 py-2">
          <textarea
            ref={inputRef}
            value={input}
            onChange={(e) => setInput(e.target.value)}
            onKeyDown={handleKeyDown}
            placeholder="问我任何关于技能包的问题..."
            rows={1}
            className="flex-1 bg-transparent text-sm resize-none outline-none placeholder:text-muted-foreground max-h-24"
            style={{ minHeight: '20px' }}
          />
          <div className="flex items-center gap-1 shrink-0">
            <button
              onClick={handleClearMessages}
              className="h-7 w-7 flex items-center justify-center rounded hover:bg-background/50 text-muted-foreground"
              title="清空对话"
            >
              <Trash2 className="h-3.5 w-3.5" />
            </button>
            <button
              onClick={handleSend}
              disabled={!input.trim() || isStreaming}
              className="h-7 w-7 flex items-center justify-center rounded bg-primary text-primary-foreground disabled:opacity-50"
            >
              {isStreaming ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Send className="h-3.5 w-3.5" />
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  )
}
