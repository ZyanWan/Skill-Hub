import { SelectionInfo } from './SelectionInfo'
import { BatchActions } from './BatchActions'
import { useSkillsStore } from '@/stores/skillsStore'

export function ActionBar() {
  const { selectedSkills } = useSkillsStore()

  if (selectedSkills.length === 0) {
    return null
  }

  return (
    <div className="flex items-center justify-between px-4 py-2 border-t bg-muted/30">
      <SelectionInfo count={selectedSkills.length} />
      <BatchActions skills={selectedSkills} />
    </div>
  )
}

export { SelectionInfo, BatchActions }
