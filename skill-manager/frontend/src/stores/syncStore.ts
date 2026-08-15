import { create } from 'zustand'
import type { SyncState, SyncStatusResponse } from '../../../shared/types'

interface SyncStateStore {
  syncStates: Record<string, SyncState>
  syncStatus: SyncStatusResponse | null
  isSyncing: boolean

  setSyncStates: (states: Record<string, SyncState>) => void
  setSyncStatus: (status: SyncStatusResponse) => void
  setIsSyncing: (isSyncing: boolean) => void
}

export const useSyncStore = create<SyncStateStore>((set) => ({
  syncStates: {},
  syncStatus: null,
  isSyncing: false,

  setSyncStates: (states) => set({ syncStates: states }),

  setSyncStatus: (status) => set({ syncStatus: status }),

  setIsSyncing: (isSyncing) => set({ isSyncing }),
}))
