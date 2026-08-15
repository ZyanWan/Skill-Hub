import { useEffect, useState } from 'react'
import { Loader2 } from 'lucide-react'
import { ScrollArea } from '../ui/ScrollArea'
import { PreviewHeader } from './PreviewHeader'
import { FileList } from './FileList'
import { ContentPreview } from './ContentPreview'
import { useSkillsStore } from '@/stores/skillsStore'
import { skillsApi } from '@/api/skills'
import { showToast } from '../ui/Toast'
import type { SkillDetail, SkillFile } from '../../../../shared/types'

export function SkillPreview() {
  const { selectedSkill } = useSkillsStore()
  const [skillDetail, setSkillDetail] = useState<SkillDetail | null>(null)
  const [selectedFile, setSelectedFile] = useState<SkillFile | null>(null)
  const [fileContent, setFileContent] = useState<string | null>(null)
  const [isLoading, setIsLoading] = useState(false)
  const [isLoadingFile, setIsLoadingFile] = useState(false)

  useEffect(() => {
    const fetchSkillDetail = async () => {
      if (!selectedSkill) {
        setSkillDetail(null)
        setSelectedFile(null)
        setFileContent(null)
        return
      }

      setIsLoading(true)
      try {
        const response = await skillsApi.getSkillDetail(selectedSkill.path)
        setSkillDetail(response.skill)
        setSelectedFile(null)
        setFileContent(null)
      } catch (error) {
        console.error('获取技能详情失败:', error)
        showToast('获取技能详情失败', 'error')
      } finally {
        setIsLoading(false)
      }
    }

    fetchSkillDetail()
  }, [selectedSkill])

  const handleFileSelect = async (file: SkillFile) => {
    setSelectedFile(file)
    setFileContent(null)
    
    if (file.isBinary) {
      return
    }

    setIsLoadingFile(true)
    try {
      const response = await skillsApi.getFileContent(selectedSkill!.path, file.path)
      setFileContent(response.content)
    } catch (error) {
      console.error('获取文件内容失败:', error)
      setFileContent(null)
    } finally {
      setIsLoadingFile(false)
    }
  }

  if (!selectedSkill) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-center text-muted-foreground">
          <p className="text-lg">选择一个技能查看详情</p>
          <p className="text-sm mt-1">点击左侧技能树中的技能</p>
        </div>
      </div>
    )
  }

  if (isLoading) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  if (!skillDetail) {
    return (
      <div className="flex-1 flex items-center justify-center bg-background">
        <div className="text-muted-foreground">技能详情加载失败</div>
      </div>
    )
  }

  return (
    <div className="flex-1 flex flex-col bg-background min-w-0">
      <PreviewHeader skill={skillDetail} />
      <div className="flex flex-1 overflow-hidden min-w-0">
        <div className="w-[240px] min-w-[240px] border-r overflow-hidden">
          <ScrollArea className="h-full">
            <FileList
              files={skillDetail.files}
              selectedFile={selectedFile}
              onFileSelect={handleFileSelect}
            />
          </ScrollArea>
        </div>
        <div className="flex-1 min-w-0 overflow-hidden">
          <ScrollArea className="h-full">
            <ContentPreview
              file={selectedFile}
              content={fileContent}
              skillMdContent={skillDetail.skillMdContent}
              isLoading={isLoadingFile}
            />
          </ScrollArea>
        </div>
      </div>
    </div>
  )
}

export { PreviewHeader, FileList, ContentPreview }
