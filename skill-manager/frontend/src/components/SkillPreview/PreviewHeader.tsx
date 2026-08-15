import { useState } from 'react'
import { RefreshCw, Trash2, Download, FolderOpen, FileText, Calendar } from 'lucide-react'
import { Button } from '../ui/Button'
import { Badge } from '../ui/Badge'
import { CATEGORY_LABELS, type Category } from '../../../../shared/types'
import { useSyncStore } from '@/stores/syncStore'
import { useRefreshSyncStatus } from '@/hooks/useRefreshSyncStatus'
import { syncApi } from '@/api/sync'
import { showToast } from '../ui/Toast'
import { DeleteDialog } from '../Dialogs/DeleteDialog'
import type { SkillDetail } from '../../../../shared/types'

interface PreviewHeaderProps {
  skill: SkillDetail
}

export function PreviewHeader({ skill }: PreviewHeaderProps) {
  const syncStates = useSyncStore((s) => s.syncStates)
  const syncState = syncStates[skill.path]
  const { refresh: refreshSyncStatus } = useRefreshSyncStatus()
  const [deleteDialogOpen, setDeleteDialogOpen] = useState(false)

  const handleRefreshStatus = async () => {
    try {
      await refreshSyncStatus()
      showToast('状态已刷新', 'success')
    } catch (error) {
      console.error('刷新状态失败:', error)
      showToast('刷新状态失败', 'error')
    }
  }

  const handleExport = async () => {
    try {
      const response = await syncApi.syncSkill({ path: skill.path })
      if (response.success) {
        showToast(`导出成功: ${response.zipPath}`, 'success')
        await refreshSyncStatus()
      }
    } catch (error) {
      console.error('导出失败:', error)
      showToast('导出失败', 'error')
    }
  }

  const handleDelete = () => {
    setDeleteDialogOpen(true)
  }

  const getStatusVariant = () => {
    if (!syncState) return 'secondary'
    switch (syncState.status) {
      case 'synced':
        return 'synced'
      case 'pending':
        return 'pending'
      case 'missing':
        return 'missing'
      case 'error':
        return 'error'
      default:
        return 'secondary'
    }
  }

  const getStatusText = () => {
    if (!syncState) return '未知'
    switch (syncState.status) {
      case 'synced':
        return '已同步'
      case 'pending':
        return '待同步'
      case 'missing':
        return '缺失'
      case 'error':
        return '失败'
      default:
        return '未知'
    }
  }

  return (
    <div className="border-b p-4">
      <div className="flex items-center justify-between mb-2">
        <h2 className="text-xl font-semibold">{skill.name}</h2>
        <div className="flex items-center gap-2">
          <Button variant="outline" size="sm" onClick={handleRefreshStatus}>
            <RefreshCw className="h-4 w-4 mr-1" />
            同步
          </Button>
          <Button variant="outline" size="sm" onClick={handleExport}>
            <Download className="h-4 w-4 mr-1" />
            导出
          </Button>
          <Button variant="outline" size="sm" onClick={handleDelete}>
            <Trash2 className="h-4 w-4 mr-1" />
            删除
          </Button>
        </div>
      </div>
      <div className="flex items-center gap-4 text-sm text-muted-foreground">
        <div className="flex items-center gap-1">
          <FolderOpen className="h-4 w-4" />
          <span>{CATEGORY_LABELS[skill.category as Category] || skill.category.replace(/-/g, ' ')}</span>
        </div>
        <div className="flex items-center gap-1">
          <Badge variant={getStatusVariant()}>{getStatusText()}</Badge>
        </div>
        <div className="flex items-center gap-1">
          <FileText className="h-4 w-4" />
          <span>{skill.files.length} 个文件</span>
        </div>
        <div className="flex items-center gap-1">
          <Calendar className="h-4 w-4" />
          <span>最后修改: {new Date(skill.lastModified).toLocaleDateString()}</span>
        </div>
      </div>
      {skill.description && (
        <p className="mt-2 text-sm text-muted-foreground line-clamp-2">
          {skill.description}
        </p>
      )}
      <DeleteDialog
        open={deleteDialogOpen}
        onOpenChange={setDeleteDialogOpen}
        skills={[{ name: skill.name, path: skill.path } as any]}
      />
    </div>
  )
}