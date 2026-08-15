import { useSyncStore } from '@/stores/syncStore'
import { useSkillsStore } from '@/stores/skillsStore'

export function StatsBar() {
  const { syncStates } = useSyncStore()
  const { skills } = useSkillsStore()

  const total = skills.length
  const synced = Object.values(syncStates).filter((s) => s.status === 'synced').length
  const pending = Object.values(syncStates).filter((s) => s.status === 'pending').length

  return (
    <div className="flex items-center gap-2 text-xs text-muted-foreground whitespace-nowrap">
      <span>
        <span className="font-medium text-foreground">{total}</span> 个技能
      </span>
      <span className="h-3 w-px bg-border" />
      <span>
        <span className="font-medium text-emerald-500">{synced}</span> 已同步
      </span>
      <span className="h-3 w-px bg-border" />
      <span>
        <span className="font-medium text-amber-500">{pending}</span> 待同步
      </span>
    </div>
  )
}
