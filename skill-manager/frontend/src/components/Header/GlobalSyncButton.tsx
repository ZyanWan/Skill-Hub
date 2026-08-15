import { RefreshCw } from 'lucide-react'
import { Button } from '../ui/Button'
import { useSyncStore } from '@/stores/syncStore'
import { useRefreshSyncStatus } from '@/hooks/useRefreshSyncStatus'
import { showToast } from '../ui/Toast'

export function GlobalSyncButton() {
  const { isSyncing, setIsSyncing } = useSyncStore()
  const { refresh: refreshSyncStatus } = useRefreshSyncStatus()

  const handleRefreshStatus = async () => {
    if (isSyncing) return

    setIsSyncing(true)
    try {
      await refreshSyncStatus()
      showToast('状态已刷新', 'success')
    } catch (error) {
      console.error('刷新状态失败:', error)
      showToast('刷新状态失败', 'error')
    } finally {
      setIsSyncing(false)
    }
  }

  return (
    <Button
      variant="ghost"
      size="icon"
      onClick={handleRefreshStatus}
      disabled={isSyncing}
      title="刷新同步状态"
      className="h-8 w-8"
    >
      <RefreshCw className={`h-4 w-4 ${isSyncing ? 'animate-spin' : ''}`} />
    </Button>
  )
}
