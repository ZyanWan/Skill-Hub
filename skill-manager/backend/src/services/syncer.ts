import fs from 'fs-extra'
import path from 'path'
import { config } from '../config'
import type { SyncState, SyncStatusResponse } from '../../../shared/types'

export async function checkSyncStatus(skillPath: string): Promise<SyncState> {
  const skillFullPath = path.join(config.skillMainPath, skillPath)
  const zipPath = path.join(config.inputZipPath, skillPath + '.zip')

  const skillStat = await fs.stat(skillFullPath)
  const skillModifiedTime = skillStat.mtime

  const zipExists = await fs.pathExists(zipPath)

  if (!zipExists) {
    return {
      skillPath,
      status: 'missing',
      zipExists: false,
      zipModifiedTime: null,
      skillModifiedTime,
      lastSyncTime: null,
    }
  }

  const zipStat = await fs.stat(zipPath)
  const zipModifiedTime = zipStat.mtime

  if (zipModifiedTime < skillModifiedTime) {
    return {
      skillPath,
      status: 'pending',
      zipExists: true,
      zipModifiedTime,
      skillModifiedTime,
      lastSyncTime: zipModifiedTime,
    }
  }

  return {
    skillPath,
    status: 'synced',
    zipExists: true,
    zipModifiedTime,
    skillModifiedTime,
    lastSyncTime: zipModifiedTime,
  }
}

export async function getAllSyncStatus(skillPaths: string[]): Promise<Record<string, SyncState>> {
  const states: Record<string, SyncState> = {}

  await Promise.all(
    skillPaths.map(async (skillPath) => {
      try {
        states[skillPath] = await checkSyncStatus(skillPath)
      } catch (error) {
        states[skillPath] = {
          skillPath,
          status: 'error',
          zipExists: false,
          zipModifiedTime: null,
          skillModifiedTime: new Date(),
          lastSyncTime: null,
        }
      }
    })
  )

  return states
}

export async function getSyncStatusSummary(skillPaths: string[]): Promise<SyncStatusResponse> {
  const states = await getAllSyncStatus(skillPaths)
  const details = Object.values(states)

  return {
    totalSkills: skillPaths.length,
    synced: details.filter((s) => s.status === 'synced').length,
    pending: details.filter((s) => s.status === 'pending').length,
    missing: details.filter((s) => s.status === 'missing').length,
    error: details.filter((s) => s.status === 'error').length,
    details,
  }
}
