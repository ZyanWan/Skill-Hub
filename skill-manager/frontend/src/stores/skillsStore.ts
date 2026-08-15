import { create } from 'zustand'
import type { Skill, SyncStatus } from '../../../shared/types'

interface SkillsState {
  skills: Skill[]
  categories: { name: string; label: string; count: number }[]
  selectedSkill: Skill | null
  selectedSkills: Skill[]
  searchQuery: string
  categoryFilter: string | null
  statusFilter: SyncStatus | null
  isLoading: boolean

  setSkills: (skills: Skill[]) => void
  setCategories: (categories: { name: string; label: string; count: number }[]) => void
  selectSkill: (skill: Skill | null) => void
  toggleSkillSelection: (skill: Skill) => void
  clearSelection: () => void
  setSearchQuery: (query: string) => void
  setCategoryFilter: (category: string | null) => void
  setStatusFilter: (status: SyncStatus | null) => void
  removeSkill: (path: string) => void
  setLoading: (loading: boolean) => void
}

export const useSkillsStore = create<SkillsState>((set, get) => ({
  skills: [],
  categories: [],
  selectedSkill: null,
  selectedSkills: [],
  searchQuery: '',
  categoryFilter: null,
  statusFilter: null,
  isLoading: false,

  setSkills: (skills) => set({ skills }),

  setCategories: (categories) => set({ categories }),

  selectSkill: (skill) => set({ selectedSkill: skill }),

  toggleSkillSelection: (skill) => {
    const { selectedSkills } = get()
    const isSelected = selectedSkills.some((s) => s.path === skill.path)
    if (isSelected) {
      set({ selectedSkills: selectedSkills.filter((s) => s.path !== skill.path) })
    } else {
      set({ selectedSkills: [...selectedSkills, skill] })
    }
  },

  clearSelection: () => set({ selectedSkills: [] }),

  setSearchQuery: (query) => set({ searchQuery: query }),

  setCategoryFilter: (category) => set({ categoryFilter: category }),

  setStatusFilter: (status) => set({ statusFilter: status }),

  removeSkill: (path) => {
    const { skills, selectedSkill, selectedSkills } = get()
    set({
      skills: skills.filter((s) => s.path !== path),
      selectedSkill: selectedSkill?.path === path ? null : selectedSkill,
      selectedSkills: selectedSkills.filter((s) => s.path !== path),
    })
  },

  setLoading: (loading) => set({ isLoading: loading }),
}))
