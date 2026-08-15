import { fetchApi } from './client'
import type {
  SyncRequest,
  SyncResponse,
  BatchSyncRequest,
  BatchSyncResponse,
  SyncStatusResponse,
  UpdateIndexRequest,
  UpdateIndexResponse,
} from '../../../shared/types'

export const syncApi = {
  syncSkill: (data: SyncRequest) => {
    return fetchApi<SyncResponse>('/sync', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  batchSync: (data: BatchSyncRequest) => {
    return fetchApi<BatchSyncResponse>('/sync/batch', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },

  getSyncStatus: () => {
    return fetchApi<SyncStatusResponse>('/sync/status')
  },

  updateIndex: (data: UpdateIndexRequest) => {
    return fetchApi<UpdateIndexResponse>('/index/update', {
      method: 'POST',
      body: JSON.stringify(data),
    })
  },
}
