import { useSyncStore } from '@/stores/syncStore'
import { syncApi } from '@/api/sync'

export function useRefreshSyncStatus() {
  const { setSyncStates, setSyncStatus } = useSyncStore()

  const refresh = async () => {
    const status = await syncApi.getSyncStatus()
    setSyncStatus(status)
    const statesMap: Record<string, typeof status.details[0]> = {}
    status.details.forEach((detail) => {
      statesMap[detail.skillPath] = detail
    })
    setSyncStates(statesMap)
    return status
  }

  return { refresh }
}
