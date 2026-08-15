import { Menu } from 'lucide-react'
import { SearchBar } from './SearchBar'
import { CategoryFilter } from './CategoryFilter'
import { StatusFilter } from './StatusFilter'
import { ThemeToggle } from './ThemeToggle'
import { GlobalSyncButton } from './GlobalSyncButton'
import { StatsBar } from './StatsBar'
import { Button } from '../ui/Button'

interface HeaderProps {
  onToggleSidebar: () => void
}

export function Header({ onToggleSidebar }: HeaderProps) {
  return (
    <header className="flex items-center border-b bg-background">
      {/* 左侧: 与侧边栏等宽对齐 */}
      <div className="w-[280px] shrink-0 flex items-center justify-between px-3 py-2.5 border-r">
        <h1 className="text-2xl font-title font-bold tracking-tight whitespace-nowrap">Skill Manager</h1>
        <Button
          variant="ghost"
          size="icon"
          onClick={onToggleSidebar}
          className="h-10 w-10 shrink-0"
        >
          <Menu className="h-5 w-5" />
        </Button>
      </div>

      {/* 右侧: 搜索 + 统计 + 筛选 + 操作 */}
      <div className="flex-1 flex items-center gap-3 px-4 py-2.5 min-w-0">
        <div className="flex-1 min-w-0">
          <SearchBar />
        </div>
        <StatsBar />
        <CategoryFilter />
        <StatusFilter />
        <div className="flex items-center gap-1 shrink-0">
          <ThemeToggle />
          <GlobalSyncButton />
        </div>
      </div>
    </header>
  )
}

export { SearchBar, CategoryFilter, StatusFilter, ThemeToggle, GlobalSyncButton, StatsBar }
