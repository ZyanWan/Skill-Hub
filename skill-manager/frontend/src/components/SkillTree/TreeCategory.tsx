import { useState } from 'react'
import { ChevronRight, ChevronDown, Folder } from 'lucide-react'
import { cn } from '@/lib/utils'
import { TreeSkill } from './TreeSkill'
import type { Skill } from '../../../../shared/types'

interface TreeCategoryProps {
  category: string
  label: string
  count: number
  skills: Skill[]
}

export function TreeCategory({ label, count, skills }: TreeCategoryProps) {
  const [isExpanded, setIsExpanded] = useState(true)

  return (
    <div className="mb-1">
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="flex items-center w-full px-2 py-1.5 text-sm font-medium rounded-md hover:bg-accent transition-colors"
      >
        {isExpanded ? (
          <ChevronDown className="h-4 w-4 mr-1 text-muted-foreground" />
        ) : (
          <ChevronRight className="h-4 w-4 mr-1 text-muted-foreground" />
        )}
        <Folder className="h-4 w-4 mr-2 text-muted-foreground" />
        <span className="flex-1 text-left">{label}</span>
        <span className="text-xs text-muted-foreground">({count})</span>
      </button>
      <div
        className={cn(
          'ml-4 space-y-0.5 overflow-hidden transition-all',
          isExpanded ? 'max-h-[2000px] opacity-100' : 'max-h-0 opacity-0'
        )}
      >
        {skills.map((skill) => (
          <TreeSkill key={skill.path} skill={skill} />
        ))}
      </div>
    </div>
  )
}
