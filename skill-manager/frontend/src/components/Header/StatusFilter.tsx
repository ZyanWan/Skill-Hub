import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/Select'
import { useSkillsStore } from '@/stores/skillsStore'
import type { SyncStatus } from '../../../../shared/types'

export function StatusFilter() {
  const { statusFilter, setStatusFilter } = useSkillsStore()

  return (
    <Select
      value={statusFilter || 'all'}
      onValueChange={(value) => setStatusFilter(value === 'all' ? null : value as SyncStatus)}
    >
      <SelectTrigger className="w-[120px] h-8 text-xs">
        <SelectValue placeholder="同步状态" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">全部状态</SelectItem>
        <SelectItem value="synced">已同步</SelectItem>
        <SelectItem value="pending">待同步</SelectItem>
        <SelectItem value="missing">缺失</SelectItem>
        <SelectItem value="error">失败</SelectItem>
      </SelectContent>
    </Select>
  )
}
