import { useState, useRef, useEffect } from 'react'
import { MessageCircle, X } from 'lucide-react'
import { useChatStore } from '@/stores/chatStore'
import { ChatPanel } from './ChatPanel'

export function DraggableFAQ() {
  const { isOpen, toggleChat } = useChatStore()
  const [position, setPosition] = useState({ x: 24, y: 24 })
  const [isDragging, setIsDragging] = useState(false)
  const dragRef = useRef<HTMLDivElement>(null)
  const startPos = useRef({ x: 0, y: 0 })
  const startMouse = useRef({ x: 0, y: 0 })

  const handleMouseDown = (e: React.MouseEvent) => {
    if (e.target !== dragRef.current) return
    setIsDragging(true)
    startMouse.current = { x: e.clientX, y: e.clientY }
    startPos.current = { ...position }
  }

  useEffect(() => {
    if (!isDragging) return

    const handleMouseMove = (e: MouseEvent) => {
      const dx = e.clientX - startMouse.current.x
      const dy = e.clientY - startMouse.current.y
      setPosition({
        x: startPos.current.x + dx,
        y: startPos.current.y - dy,
      })
    }

    const handleMouseUp = () => setIsDragging(false)

    document.addEventListener('mousemove', handleMouseMove)
    document.addEventListener('mouseup', handleMouseUp)
    return () => {
      document.removeEventListener('mousemove', handleMouseMove)
      document.removeEventListener('mouseup', handleMouseUp)
    }
  }, [isDragging])

  if (isOpen) {
    return (
      <div
        className="fixed z-50 w-[420px] h-[600px] max-h-[80vh] rounded-xl shadow-2xl border border-border bg-card flex flex-col"
        style={{ right: position.x, bottom: position.y }}
      >
        <div
          ref={dragRef}
          className="flex items-center justify-between px-4 py-3 border-b border-border cursor-move select-none bg-card"
        >
          <div className="flex items-center gap-2">
            <div className="w-2 h-2 rounded-full bg-green-500" />
            <span className="font-semibold text-sm">AI 助手</span>
          </div>
          <button
            onClick={toggleChat}
            className="h-6 w-6 flex items-center justify-center rounded hover:bg-muted"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
        <div className="flex-1 overflow-hidden">
          <ChatPanel />
        </div>
      </div>
    )
  }

  return (
    <div
      ref={dragRef}
      className="fixed z-50"
      style={{ right: position.x, bottom: position.y }}
      onMouseDown={handleMouseDown}
    >
      <button
        onClick={toggleChat}
        className="h-14 w-14 rounded-full bg-primary text-primary-foreground shadow-lg hover:bg-primary/90 flex items-center justify-center transition-all hover:scale-105"
      >
        <MessageCircle className="h-6 w-6" />
      </button>
    </div>
  )
}
