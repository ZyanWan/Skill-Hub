import { File, CheckCircle, AlertCircle, XCircle, Clock } from 'lucide-react'
import { cn } from '@/lib/utils'
import { useSkillsStore } from '@/stores/skillsStore'
import { useSyncStore } from '@/stores/syncStore'
import { Checkbox } from '../ui/Checkbox'
import { Highlight } from '../ui/Highlight'
import type { Skill } from '../../../../shared/types'

interface TreeSkillProps {
  skill: Skill
}

export function TreeSkill({ skill }: TreeSkillProps) {
  const { selectedSkill, selectSkill, selectedSkills, toggleSkillSelection, searchQuery } = useSkillsStore()
  const { syncStates } = useSyncStore()
  const isSelected = selectedSkill?.path === skill.path
  const isMultiSelected = selectedSkills.some((s) => s.path === skill.path)
  const syncState = syncStates[skill.path]

  const getStatusIcon = () => {
    if (!syncState) return null

    switch (syncState.status) {
      case 'synced':
        return <CheckCircle className="h-3 w-3 text-green-500" />
      case 'pending':
        return <Clock className="h-3 w-3 text-yellow-500" />
      case 'missing':
        return <AlertCircle className="h-3 w-3 text-orange-500" />
      case 'error':
        return <XCircle className="h-3 w-3 text-red-500" />
      default:
        return null
    }
  }

  const handleCheckboxClick = (e: React.MouseEvent) => {
    e.stopPropagation()
    toggleSkillSelection(skill)
  }

  return (
    <div
      onClick={() => selectSkill(skill)}
      className={cn(
        'flex items-center px-2 py-1.5 rounded-md cursor-pointer transition-colors group',
        isSelected
          ? 'bg-accent text-accent-foreground'
          : 'hover:bg-accent/50'
      )}
    >
      <Checkbox
        checked={isMultiSelected}
        onClick={handleCheckboxClick}
        className="mr-2"
      />
      <File className="h-4 w-4 mr-2 text-muted-foreground" />
      <span className="flex-1 text-sm truncate">
        <Highlight text={skill.name} query={searchQuery} />
      </span>
      {getStatusIcon()}
    </div>
  )
}

export { TreeCategory } from './TreeCategory'