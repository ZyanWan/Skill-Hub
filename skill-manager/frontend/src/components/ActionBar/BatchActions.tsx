import { useState } from 'react'
import { RefreshCw, Trash2, Download, X } from 'lucide-react'
import { Button } from '../ui/Button'
import { DeleteDialog } from '../Dialogs/DeleteDialog'
import { useSkillsStore } from '@/stores/skillsStore'
import { useSyncStore } from '@/stores/syncStore'
import { useRefreshSyncStatus } from '@/hooks/useRefreshSyncStatus'
import { syncApi } from '@/api/sync'
import { showToast } from '../ui/Toast'
import type { Skill } from '../../../../shared/types'

interface BatchActionsProps {
  skills: Skill[]
}

export function BatchActions({ skills }: BatchActionsProps) {
  const { clearSelection } = useSkillsStore()
  const { isSyncing, setIsSyncing } = useSyncStore()
  const { refresh: refreshSyncStatus } = useRefreshSyncStatus()
  const [showDeleteDialog, setShowDeleteDialog] = useState(false)

  const handleRefreshStatus = async () => {
    try {
      await refreshSyncStatus()
      showToast('状态已刷新', 'success')
    } catch (error) {
      console.error('刷新状态失败:', error)
      showToast('刷新状态失败', 'error')
    }
  }

  const handleBatchExport = async () => {
    if (isSyncing) return

    setIsSyncing(true)
    try {
      const paths = skills.map((skill) => skill.path)
      const response = await syncApi.batchSync({ paths })

      if (response.success > 0) {
        showToast(`成功导出 ${response.success} 个技能`, 'success')
      }
      if (response.failed > 0) {
        showToast(`${response.failed} 个技能导出失败`, 'error')
      }

      await refreshSyncStatus()
    } catch (error) {
      console.error('批量导出失败:', error)
      showToast('批量导出失败', 'error')
    } finally {
      setIsSyncing(false)
    }
  }

  return (
    <>
      <div className="flex items-center gap-2">
        <Button
          variant="outline"
          size="sm"
          onClick={handleRefreshStatus}
        >
          <RefreshCw className="h-4 w-4 mr-1" />
          刷新状态
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={handleBatchExport}
          disabled={isSyncing}
        >
          <Download className={`h-4 w-4 mr-1 ${isSyncing ? 'animate-spin' : ''}`} />
          导出zip
        </Button>
        <Button
          variant="outline"
          size="sm"
          onClick={() => setShowDeleteDialog(true)}
        >
          <Trash2 className="h-4 w-4 mr-1" />
          删除选中
        </Button>
        <Button variant="ghost" size="sm" onClick={clearSelection}>
          <X className="h-4 w-4 mr-1" />
          取消选择
        </Button>
      </div>

      <DeleteDialog
        open={showDeleteDialog}
        onOpenChange={setShowDeleteDialog}
        skills={skills}
      />
    </>
  )
}