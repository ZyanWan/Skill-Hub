import { FileX, Download } from 'lucide-react'
import { Button } from '../ui/Button'
import { MarkdownPreview } from './MarkdownPreview'
import { CodePreview } from './CodePreview'
import type { SkillFile } from '../../../../shared/types'

interface ContentPreviewProps {
  file: SkillFile | null
  content: string | null
  skillMdContent: string
  isLoading?: boolean
}

export function ContentPreview({ file, content, skillMdContent, isLoading }: ContentPreviewProps) {
  if (!file) {
    return (
      <div className="p-4 min-w-0">
        <MarkdownPreview content={skillMdContent} />
      </div>
    )
  }

  if (file.isBinary) {
    return (
      <div className="flex flex-col items-center justify-center h-full text-center p-8">
        <FileX className="h-16 w-16 text-muted-foreground mb-4" />
        <p className="text-lg font-medium mb-2">无法预览二进制文件</p>
        <p className="text-sm text-muted-foreground mb-4">{file.name}</p>
        <Button variant="outline">
          <Download className="h-4 w-4 mr-2" />
          下载文件
        </Button>
      </div>
    )
  }

  if (isLoading || !content) {
    return (
      <div className="flex items-center justify-center h-full text-muted-foreground">
        加载中...
      </div>
    )
  }

  const getLanguage = () => {
    const ext = file.name.split('.').pop()?.toLowerCase()
    switch (ext) {
      case 'ts':
      case 'tsx':
        return 'typescript'
      case 'js':
      case 'jsx':
        return 'javascript'
      case 'py':
        return 'python'
      case 'sh':
      case 'bash':
        return 'bash'
      case 'json':
        return 'json'
      case 'md':
        return 'markdown'
      case 'yaml':
      case 'yml':
        return 'yaml'
      case 'css':
        return 'css'
      case 'html':
        return 'html'
      default:
        return 'text'
    }
  }

  if (file.type === 'markdown' || file.type === 'skill-md') {
    return (
      <div className="p-4 min-w-0">
        <MarkdownPreview content={content} />
      </div>
    )
  }

  return (
    <div className="p-4 min-w-0 overflow-hidden">
      <CodePreview content={content} language={getLanguage()} />
    </div>
  )
}
