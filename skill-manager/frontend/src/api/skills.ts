import { fetchApi } from './client'
import type {
  GetSkillsResponse,
  GetSkillDetailResponse,
  GetFilesResponse,
  GetFileContentResponse,
  DeleteSkillResponse,
  PatchSkillResponse,
  GetCategoriesResponse,
  SearchResponse,
} from '../../../shared/types'

export const skillsApi = {
  getSkills: (params?: Record<string, string>) => {
    const queryString = params ? '?' + new URLSearchParams(params).toString() : ''
    return fetchApi<GetSkillsResponse>(`/skills${queryString}`)
  },

  getSkillDetail: (path: string) => {
    const encodedPath = encodeURIComponent(path)
    return fetchApi<GetSkillDetailResponse>(`/skills/${encodedPath}`)
  },

  getFiles: (path: string) => {
    const encodedPath = encodeURIComponent(path)
    return fetchApi<GetFilesResponse>(`/skills/${encodedPath}/files`)
  },

  getFileContent: (skillPath: string, filePath: string) => {
    const encodedSkillPath = encodeURIComponent(skillPath)
    const encodedFilePath = encodeURIComponent(filePath)
    return fetchApi<GetFileContentResponse>(
      `/skills/${encodedSkillPath}/file/${encodedFilePath}`
    )
  },

  deleteSkill: (path: string, options?: { deleteZip?: boolean; updateIndex?: boolean }) => {
    const encodedPath = encodeURIComponent(path)
    const params = new URLSearchParams()
    if (options?.deleteZip !== undefined) params.set('deleteZip', String(options.deleteZip))
    if (options?.updateIndex !== undefined) params.set('updateIndex', String(options.updateIndex))
    const queryString = params.toString() ? '?' + params.toString() : ''
    return fetchApi<DeleteSkillResponse>(`/skills/${encodedPath}${queryString}`, {
      method: 'DELETE',
    })
  },

  moveSkill: (
    path: string,
    data: {
      action: 'move' | 'rename'
      newPath?: string
      newName?: string
      updateZip?: boolean
      updateIndex?: boolean
    }
  ) => {
    const encodedPath = encodeURIComponent(path)
    return fetchApi<PatchSkillResponse>(`/skills/${encodedPath}`, {
      method: 'PATCH',
      body: JSON.stringify(data),
    })
  },

  getCategories: () => {
    return fetchApi<GetCategoriesResponse>('/categories')
  },

  search: (query: string, scope?: string, category?: string) => {
    const params = new URLSearchParams({ q: query })
    if (scope) params.set('scope', scope)
    if (category) params.set('category', category)
    return fetchApi<SearchResponse>(`/search?${params.toString()}`)
  },
}
