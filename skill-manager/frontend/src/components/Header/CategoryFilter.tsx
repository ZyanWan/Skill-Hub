import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '../ui/Select'
import { useSkillsStore } from '@/stores/skillsStore'

export function CategoryFilter() {
  const { categoryFilter, setCategoryFilter, categories } = useSkillsStore()

  return (
    <Select
      value={categoryFilter || 'all'}
      onValueChange={(value) => setCategoryFilter(value === 'all' ? null : value)}
    >
      <SelectTrigger className="w-[160px] h-8 text-xs">
        <SelectValue placeholder="选择分类" />
      </SelectTrigger>
      <SelectContent>
        <SelectItem value="all">全部分类</SelectItem>
        {categories.map((cat) => (
          <SelectItem key={cat.name} value={cat.name}>
            {cat.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  )
}
