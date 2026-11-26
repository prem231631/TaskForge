
import { useEffect, useState } from 'react'
import Sidebar from '../components/Sidebar'
import Header from '../components/Header'
import './DashboardLayout.css'

export default function DashboardLayout({ children }) {
  const [isSidebarCollapsed, setIsSidebarCollapsed] = useState(false)
  const [isMobileSidebarOpen, setIsMobileSidebarOpen] = useState(false)

  useEffect(() => {
    function handleEscape(event) {
      if (event.key === 'Escape') {
        setIsMobileSidebarOpen(false)
      }
    }

    window.addEventListener('keydown', handleEscape)

    return () => {
      window.removeEventListener('keydown', handleEscape)
    }
  }, [])

  function toggleSidebar() {
    setIsSidebarCollapsed((current) => !current)
  }

  function closeMobileSidebar() {
    setIsMobileSidebarOpen(false)
  }

  return (
    <div
      className={`dashboard-layout ${
        isSidebarCollapsed
          ? 'dashboard-layout--collapsed'
          : ''
      }`}
    >
      {isMobileSidebarOpen && (
        <button
          type="button"
          className="dashboard-layout__backdrop"
          aria-label="Close navigation"
          onClick={closeMobileSidebar}
        />
      )}

      <div
        className={`dashboard-layout__sidebar ${
          isMobileSidebarOpen
            ? 'dashboard-layout__sidebar--mobile-open'
            : ''
        }`}
      >
        <Sidebar
          collapsed={isSidebarCollapsed && !isMobileSidebarOpen}
          onToggleCollapse={toggleSidebar}
          onCloseMobile={closeMobileSidebar}
        />
      </div>

      <div className="dashboard-layout__main">
        <Header
          onMobileMenuClick={() =>
            setIsMobileSidebarOpen(true)
          }
        />

        <main className="dashboard-layout__content">
          <div className="dashboard-layout__content-inner">
            {children}
          </div>
        </main>
      </div>
    </div>
  )
}
