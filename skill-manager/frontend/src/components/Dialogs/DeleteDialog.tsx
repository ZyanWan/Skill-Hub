import { useState } from 'react'
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogFooter,
  DialogHeader,
  DialogTitle,
} from '../ui/Dialog'
import { Button } from '../ui/Button'
import { Checkbox } from '../ui/Checkbox'
import { useSkillsStore } from '@/stores/skillsStore'
import { skillsApi } from '@/api/skills'
import { showToast } from '../ui/Toast'
import type { Skill } from '../../../../shared/types'

interface DeleteDialogProps {
  open: boolean
  onOpenChange: (open: boolean) => void
  skills: Skill[]
}

export function DeleteDialog({ open, onOpenChange, skills }: DeleteDialogProps) {
  const { removeSkill, clearSelection } = useSkillsStore()
  const [deleteZip, setDeleteZip] = useState(true)
  const [updateIndex, setUpdateIndex] = useState(true)
  const [isDeleting, setIsDeleting] = useState(false)

  const handleDelete = async () => {
    setIsDeleting(true)
    try {
      for (const skill of skills) {
        await skillsApi.deleteSkill(skill.path, { deleteZip, updateIndex })
        removeSkill(skill.path)
      }
      clearSelection()
      onOpenChange(false)
    } catch (error) {
      console.error('删除失败:', error)
      showToast('删除失败，请重试', 'error')
    } finally {
      setIsDeleting(false)
    }
  }

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>确认删除</DialogTitle>
          <DialogDescription>
            将删除以下技能：
          </DialogDescription>
        </DialogHeader>
        <div className="max-h-[200px] overflow-auto">
          <ul className="list-disc list-inside text-sm space-y-1">
            {skills.map((skill) => (
              <li key={skill.path}>{skill.name}</li>
            ))}
          </ul>
        </div>
        <div className="space-y-3">
          <div className="flex items-center space-x-2">
            <Checkbox
              id="deleteZip"
              checked={deleteZip}
              onCheckedChange={(checked) => setDeleteZip(checked as boolean)}
            />
            <label
              htmlFor="deleteZip"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              同时删除 input-zip 中的 zip 文件
            </label>
          </div>
          <div className="flex items-center space-x-2">
            <Checkbox
              id="updateIndex"
              checked={updateIndex}
              onCheckedChange={(checked) => setUpdateIndex(checked as boolean)}
            />
            <label
              htmlFor="updateIndex"
              className="text-sm font-medium leading-none peer-disabled:cursor-not-allowed peer-disabled:opacity-70"
            >
              同时更新 INDEX.md 中的记录
            </label>
          </div>
        </div>
        <DialogDescription className="text-destructive text-sm">
          文件将移至回收站，可在 .trash 目录中恢复。
        </DialogDescription>
        <DialogFooter>
          <Button variant="outline" onClick={() => onOpenChange(false)}>
            取消
          </Button>
          <Button
            variant="destructive"
            onClick={handleDelete}
            disabled={isDeleting}
          >
            {isDeleting ? '删除中...' : '确认删除'}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  )
}
