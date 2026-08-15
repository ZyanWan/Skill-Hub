import fs from 'fs-extra'
import path from 'path'
import archiver from 'archiver'
import { config } from '../config'
import { checkSyncStatus } from './syncer'
import type { SyncResponse, BatchSyncResponse } from '../../../shared/types'

export async function createZip(sourcePath: string, targetPath: string): Promise<void> {
  await fs.ensureDir(path.dirname(targetPath))

  return new Promise((resolve, reject) => {
    const output = fs.createWriteStream(targetPath)
    const archive = archiver('zip', { zlib: { level: 9 } })

    output.on('close', () => {
      resolve()
    })

    archive.on('error', (err) => {
      reject(err)
    })

    archive.pipe(output)
    archive.directory(sourcePath, path.basename(sourcePath))
    archive.finalize()
  })
}

export async function syncSkill(
  skillPath: string,
  force: boolean = false
): Promise<SyncResponse> {
  const startTime = Date.now()

  const skillFullPath = path.join(config.skillMainPath, skillPath)
  const zipDir = path.join(config.inputZipPath, path.dirname(skillPath))
  const zipPath = path.join(zipDir, path.basename(skillPath) + '.zip')

  try {
    await fs.ensureDir(zipDir)

    if (!force && (await fs.pathExists(zipPath))) {
      const status = await checkSyncStatus(skillPath)
      if (status.status === 'synced') {
        const stat = await fs.stat(zipPath)
        return {
          success: true,
          zipPath,
          size: stat.size,
          duration: Date.now() - startTime,
          error: undefined,
        }
      }
    }

    if (await fs.pathExists(zipPath)) {
      await fs.remove(zipPath)
    }

    await createZip(skillFullPath, zipPath)

    const stat = await fs.stat(zipPath)
    return {
      success: true,
      zipPath,
      size: stat.size,
      duration: Date.now() - startTime,
      error: undefined,
    }
  } catch (error) {
    return {
      success: false,
      zipPath,
      size: 0,
      duration: Date.now() - startTime,
      error: error instanceof Error ? error.message : '同步失败',
    }
  }
}

export async function batchSync(
  paths: string[],
  force: boolean = false
): Promise<BatchSyncResponse> {
  const results = await Promise.all(
    paths.map(async (path) => {
      const result = await syncSkill(path, force)
      return {
        path,
        success: result.success,
        error: result.error,
      }
    })
  )

  return {
    total: paths.length,
    success: results.filter((r) => r.success).length,
    failed: results.filter((r) => !r.success).length,
    results,
  }
}
