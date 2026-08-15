import { useState, useEffect } from 'react'
import { Search, X } from 'lucide-react'
import { Input } from '../ui/Input'
import { useSkillsStore } from '@/stores/skillsStore'
import { useDebounce } from '@/hooks/useDebounce'

export function SearchBar() {
  const { setSearchQuery } = useSkillsStore()
  const [inputValue, setInputValue] = useState('')
  
  const debouncedSearch = useDebounce(inputValue, 300)

  useEffect(() => {
    setSearchQuery(debouncedSearch)
  }, [debouncedSearch, setSearchQuery])

  const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setInputValue(e.target.value)
  }

  const handleClear = () => {
    setInputValue('')
    setSearchQuery('')
  }

  return (
    <div className="relative w-full max-w-sm">
      <Search className="absolute left-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground" />
      <Input
        placeholder="搜索技能名称或描述..."
        value={inputValue}
        onChange={handleChange}
        className="pl-9 pr-9"
      />
      {inputValue && (
        <button
          onClick={handleClear}
          className="absolute right-3 top-1/2 -translate-y-1/2 h-4 w-4 text-muted-foreground hover:text-foreground transition-colors"
        >
          <X className="h-4 w-4" />
        </button>
      )}
    </div>
  )
}