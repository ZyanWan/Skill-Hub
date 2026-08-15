import { useEffect, useMemo } from 'react'
import { Loader2 } from 'lucide-react'
import { ScrollArea } from '../ui/ScrollArea'
import { TreeCategory } from './TreeCategory'
import { useSkillsStore } from '@/stores/skillsStore'
import { skillsApi } from '@/api/skills'
import { showToast } from '../ui/Toast'
import { Search } from 'lucide-react'

interface SkillTreeProps {
  isOpen: boolean
}

export function SkillTree({ isOpen }: SkillTreeProps) {
  const { categories, isLoading, statusFilter, searchQuery, setSkills, setCategories, setLoading } = useSkillsStore()

  useEffect(() => {
    const fetchSkills = async () => {
      setLoading(true)
      try {
        const params: Record<string, string> = {}
        if (statusFilter) {
          params.syncStatus = statusFilter
        }
        const response = await skillsApi.getSkills(params)
        setSkills(response.skills)
        const categoriesWithLabel = response.categories.map(cat => ({
          name: cat.name,
          label: cat.label,
          count: cat.count,
        }))
        setCategories(categoriesWithLabel)
      } catch (error) {
        console.error('获取技能列表失败:', error)
        showToast('获取技能列表失败', 'error')
      } finally {
        setLoading(false)
      }
    }

    fetchSkills()
  }, [setSkills, setCategories, setLoading, statusFilter])

  const filteredSkills = useSkillsStore((state) => {
    let result = state.skills

    if (state.searchQuery) {
      const query = state.searchQuery.toLowerCase()
      result = result.filter(
        (skill) =>
          skill.name.toLowerCase().includes(query) ||
          skill.description.toLowerCase().includes(query) ||
          skill.category.toLowerCase().includes(query)
      )
    }

    if (state.categoryFilter) {
      result = result.filter((skill) => skill.category === state.categoryFilter)
    }

    return result
  })

  const groupedSkills = useMemo(() => 
    categories.map((cat) => ({
      ...cat,
      skills: filteredSkills.filter((skill) => skill.category === cat.name),
    })).filter((cat) => cat.skills.length > 0),
    [categories, filteredSkills]
  )

  if (!isOpen) {
    return null
  }

  if (isLoading) {
    return (
      <div className="w-[280px] border-r bg-muted/30 flex items-center justify-center">
        <Loader2 className="h-5 w-5 animate-spin text-muted-foreground" />
      </div>
    )
  }

  return (
    <div className="w-[280px] border-r bg-muted/30">
      <ScrollArea className="h-full">
        <div className="p-2">
          {groupedSkills.length > 0 ? (
            groupedSkills.map((category) => (
              <TreeCategory
                key={category.name}
                category={category.name}
                label={category.label}
                count={category.skills.length}
                skills={category.skills}
              />
            ))
          ) : searchQuery ? (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <Search className="h-8 w-8 mb-3 opacity-50" />
              <p className="text-sm">未找到匹配的技能</p>
              <p className="text-xs mt-1">尝试使用其他关键词搜索</p>
            </div>
          ) : (
            <div className="flex flex-col items-center justify-center py-12 text-muted-foreground">
              <p className="text-sm">暂无技能</p>
            </div>
          )}
        </div>
      </ScrollArea>
    </div>
  )
}

export { TreeCategory, TreeSkill } from './TreeSkill'