import { useEffect, useState } from 'react'
import { Header } from './components/Header'
import { SkillTree } from './components/SkillTree'
import { SkillPreview } from './components/SkillPreview'
import { ActionBar } from './components/ActionBar'
import { DraggableFAQ } from './components/AI/DraggableFAQ'
import { useThemeStore } from './stores/themeStore'
import { useRefreshSyncStatus } from './hooks/useRefreshSyncStatus'
import { ToastContainer } from './components/ui/Toast'

function App() {
  const { theme } = useThemeStore()
  const [sidebarOpen, setSidebarOpen] = useState(true)
  const { refresh: refreshSyncStatus } = useRefreshSyncStatus()

  useEffect(() => {
    const root = window.document.documentElement
    root.classList.remove('light', 'dark')

    if (theme === 'system') {
      const systemTheme = window.matchMedia('(prefers-color-scheme: dark)').matches
        ? 'dark'
        : 'light'
      root.classList.add(systemTheme)
    } else {
      root.classList.add(theme)
    }
  }, [theme])

  useEffect(() => {
    refreshSyncStatus().catch(() => {
      // Silently ignore initial sync status load errors
    })
  }, [refreshSyncStatus])

  return (
    <div className="flex flex-col h-screen bg-background">
      <Header onToggleSidebar={() => setSidebarOpen(!sidebarOpen)} />
      <div className="flex flex-1 overflow-hidden">
        <SkillTree isOpen={sidebarOpen} />
        <SkillPreview />
      </div>
      <ActionBar />
      <DraggableFAQ />
      <ToastContainer />
    </div>
  )
}

export default App