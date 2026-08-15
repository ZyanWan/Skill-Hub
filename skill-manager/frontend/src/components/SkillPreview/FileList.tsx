import { FileText, FileCode, File, FileJson } from 'lucide-react'
import { cn } from '@/lib/utils'
import type { SkillFile } from '../../../../shared/types'

interface FileListProps {
  files: SkillFile[]
  selectedFile: SkillFile | null
  onFileSelect: (file: SkillFile) => void
}

export function FileList({ files, selectedFile, onFileSelect }: FileListProps) {
  const getFileIcon = (file: SkillFile) => {
    if (file.type === 'skill-md' || file.type === 'markdown') {
      return <FileText className="h-4 w-4 text-blue-500" />
    }
    if (file.type === 'script') {
      return <FileCode className="h-4 w-4 text-green-500" />
    }
    if (file.type === 'config') {
      return <FileJson className="h-4 w-4 text-yellow-500" />
    }
    if (file.isBinary) {
      return <File className="h-4 w-4 text-gray-500" />
    }
    return <File className="h-4 w-4 text-muted-foreground" />
  }

  const formatSize = (bytes: number) => {
    if (bytes < 1024) return `${bytes} B`
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(1)} KB`
    return `${(bytes / (1024 * 1024)).toFixed(1)} MB`
  }

  const sortedFiles = [...files].sort((a, b) => {
    if (a.name === 'SKILL.md') return -1
    if (b.name === 'SKILL.md') return 1
    return a.name.localeCompare(b.name)
  })

  return (
    <div className="p-2">
      <div className="text-xs font-medium text-muted-foreground mb-2 px-2">
        文件列表
      </div>
      {sortedFiles.map((file) => (
        <button
          key={file.path}
          onClick={() => onFileSelect(file)}
          className={cn(
            'flex items-center w-full px-2 py-1.5 text-sm rounded-md transition-colors',
            selectedFile?.path === file.path
              ? 'bg-accent text-accent-foreground'
              : 'hover:bg-accent/50'
          )}
        >
          {getFileIcon(file)}
          <span className="flex-1 ml-2 text-left truncate">{file.name}</span>
          <span className="ml-2 text-xs text-muted-foreground">
            {formatSize(file.size)}
          </span>
        </button>
      ))}
    </div>
  )
}
