
import { useState } from 'react'
import { NavLink } from 'react-router-dom'

import {
  LayoutDashboard,
  CheckSquare,
  FolderKanban,
  Users,
  Settings,
  Plus,
  ChevronDown,
  Check,
  Zap,
  CircleHelp,
  Bell,
  Activity as ActivityIcon,
  PanelLeftClose,
  PanelLeftOpen,
  X,
} from 'lucide-react'

import { useWorkspace } from '../context/useWorkspace'
import './Sidebar.css'

function getWorkspaceInitials(name = '') {
  return (
    name
      .trim()
      .split(/\s+/)
      .slice(0, 2)
      .map((word) => word.charAt(0).toUpperCase())
      .join('') || 'WS'
  )
}

export default function Sidebar({
  collapsed = false,
  onToggleCollapse,
  onCloseMobile,
}) {
  const [isWorkspaceMenuOpen, setIsWorkspaceMenuOpen] =
    useState(false)

  const {
    workspaces,
    selectedWorkspace,
    selectedWorkspaceId,
    selectWorkspace,
    isLoading,
  } = useWorkspace()

  function handleWorkspaceSelect(workspaceId) {
    selectWorkspace(workspaceId)
    setIsWorkspaceMenuOpen(false)
  }

  function closeWorkspaceMenu() {
    setIsWorkspaceMenuOpen(false)
  }

  function handleNavigation() {
    closeWorkspaceMenu()
    onCloseMobile?.()
  }

  const sidebarClassName = [
    'task-sidebar',
    collapsed ? 'task-sidebar--collapsed' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <aside className={sidebarClassName}>
      <div className="task-sidebar__brand">
        <div className="task-sidebar__brand-icon">
          <Zap size={23} fill="white" />
        </div>

        {!collapsed && (
          <div className="task-sidebar__brand-text">
            <h1>TaskForge</h1>
            <p>Workspace platform</p>
          </div>
        )}

        <button
          type="button"
          className="task-sidebar__collapse-button"
          onClick={onToggleCollapse}
          aria-label={
            collapsed ? 'Expand sidebar' : 'Collapse sidebar'
          }
          title={collapsed ? 'Expand sidebar' : 'Collapse sidebar'}
        >
          {collapsed ? (
            <PanelLeftOpen size={18} />
          ) : (
            <PanelLeftClose size={18} />
          )}
        </button>

        <button
          type="button"
          className="task-sidebar__mobile-close"
          onClick={onCloseMobile}
          aria-label="Close navigation"
        >
          <X size={20} />
        </button>
      </div>

      <div className="task-sidebar__workspace-wrapper">
        <button
          type="button"
          className={`task-sidebar__workspace ${
            isWorkspaceMenuOpen
              ? 'task-sidebar__workspace--open'
              : ''
          }`}
          onClick={() =>
            setIsWorkspaceMenuOpen((current) => !current)
          }
          aria-expanded={isWorkspaceMenuOpen}
          aria-haspopup="listbox"
          aria-label={
            selectedWorkspace?.name
              ? `Select workspace: ${selectedWorkspace.name}`
              : 'Select workspace'
          }
          title={
            collapsed
              ? selectedWorkspace?.name || 'Select workspace'
              : undefined
          }
        >
          <div className="task-sidebar__workspace-info">
            <div className="task-sidebar__workspace-avatar">
              {selectedWorkspace
                ? getWorkspaceInitials(selectedWorkspace.name)
                : 'WS'}
            </div>

            {!collapsed && (
              <div className="task-sidebar__workspace-text">
                <p className="task-sidebar__workspace-name">
                  {isLoading
                    ? 'Loading workspaces...'
                    : selectedWorkspace?.name || 'No workspace'}
                </p>

                <p className="task-sidebar__workspace-plan">
                  {selectedWorkspace?.role
                    ? selectedWorkspace.role === 'owner'
                      ? 'Workspace owner'
                      : 'Workspace member'
                    : 'Workspace'}
                </p>
              </div>
            )}
          </div>

          {!collapsed && (
            <ChevronDown
              size={16}
              className={`task-sidebar__workspace-chevron ${
                isWorkspaceMenuOpen
                  ? 'task-sidebar__workspace-chevron--open'
                  : ''
              }`}
            />
          )}
        </button>

        {isWorkspaceMenuOpen && (
          <div
            className="task-sidebar__workspace-menu"
            role="listbox"
            aria-label="Available workspaces"
          >
            <p className="task-sidebar__workspace-menu-heading">
              YOUR WORKSPACES
            </p>

            {isLoading ? (
              <p className="task-sidebar__workspace-empty">
                Loading your workspaces...
              </p>
            ) : workspaces.length > 0 ? (
              workspaces.map((workspace) => {
                const isSelected =
                  String(workspace.id) ===
                  String(selectedWorkspaceId)

                return (
                  <button
                    type="button"
                    key={workspace.id}
                    role="option"
                    aria-selected={isSelected}
                    className={`task-sidebar__workspace-option ${
                      isSelected
                        ? 'task-sidebar__workspace-option--active'
                        : ''
                    }`}
                    onClick={() =>
                      handleWorkspaceSelect(workspace.id)
                    }
                  >
                    <span className="task-sidebar__workspace-option-avatar">
                      {getWorkspaceInitials(workspace.name)}
                    </span>

                    <span className="task-sidebar__workspace-option-info">
                      <span className="task-sidebar__workspace-option-name">
                        {workspace.name}
                      </span>

                      <span className="task-sidebar__workspace-option-role">
                        {workspace.role === 'owner'
                          ? 'Owner'
                          : 'Member'}
                      </span>
                    </span>

                    {isSelected && (
                      <Check
                        size={16}
                        className="task-sidebar__workspace-option-check"
                      />
                    )}
                  </button>
                )
              })
            ) : (
              <>
                <p className="task-sidebar__workspace-empty">
                  You haven't joined any workspaces yet.
                </p>

                <NavLink
                  to="/workspaces"
                  className="task-sidebar__workspace-create-link"
                  onClick={handleNavigation}
                >
                  <Plus size={15} />
                  Create your first workspace
                </NavLink>
              </>
            )}
          </div>
        )}
      </div>

      <div className="task-sidebar__navigation">
        <div className="task-sidebar__group">
          {!collapsed && (
            <p className="task-sidebar__group-title">
              WORKSPACE
            </p>
          )}

          <nav className="task-sidebar__nav-list">
            <NavLink
              to="/"
              end
              title={collapsed ? 'Overview' : undefined}
              className={({ isActive }) =>
                `task-sidebar__nav-item ${
                  isActive ? 'task-sidebar__nav-item--active' : ''
                }`
              }
              onClick={handleNavigation}
            >
              <LayoutDashboard size={18} />
              <span>Overview</span>
            </NavLink>

            <NavLink
              to="/tasks"
              title={collapsed ? 'My Tasks' : undefined}
              className={({ isActive }) =>
                `task-sidebar__nav-item ${
                  isActive ? 'task-sidebar__nav-item--active' : ''
                }`
              }
              onClick={handleNavigation}
            >
              <CheckSquare size={18} />
              <span>My Tasks</span>
            </NavLink>

            <NavLink
              to="/board"
              title={collapsed ? 'Kanban Board' : undefined}
              className={({ isActive }) =>
                `task-sidebar__nav-item ${
                  isActive ? 'task-sidebar__nav-item--active' : ''
                }`
              }
              onClick={handleNavigation}
            >
              <FolderKanban size={18} />
              <span>Kanban Board</span>
            </NavLink>

            <NavLink
              to="/activity"
              title={collapsed ? 'Activity Log' : undefined}
              className={({ isActive }) =>
                `task-sidebar__nav-item ${
                  isActive ? 'task-sidebar__nav-item--active' : ''
                }`
              }
              onClick={handleNavigation}
            >
              <ActivityIcon size={18} />
              <span>Activity Log</span>
            </NavLink>

            <NavLink
              to="/notifications"
              title={collapsed ? 'Notifications' : undefined}
              className={({ isActive }) =>
                `task-sidebar__nav-item ${
                  isActive ? 'task-sidebar__nav-item--active' : ''
                }`
              }
              onClick={handleNavigation}
            >
              <Bell size={18} />
              <span>Notifications</span>
            </NavLink>

            <button
              type="button"
              className="task-sidebar__nav-item"
              disabled
              title={
                collapsed
                  ? 'Projects — coming later'
                  : 'Project management will be available in a later step.'
              }
            >
              <FolderKanban size={18} />
              <span>Projects</span>
            </button>

            <NavLink
              to="/members"
              title={collapsed ? 'Members' : undefined}
              className={({ isActive }) =>
                `task-sidebar__nav-item ${
                  isActive ? 'task-sidebar__nav-item--active' : ''
                }`
              }
              onClick={handleNavigation}
            >
              <Users size={18} />
              <span>Members</span>
            </NavLink>
          </nav>
        </div>

        <NavLink
          to="/workspaces"
          title={collapsed ? 'Manage workspaces' : undefined}
          className={({ isActive }) =>
            `task-sidebar__nav-item ${
              isActive ? 'task-sidebar__nav-item--active' : ''
            }`
          }
          onClick={handleNavigation}
        >
          <Plus size={18} />
          <span>Manage workspaces</span>
        </NavLink>
      </div>

      <div className="task-sidebar__footer">
        <button
          type="button"
          className="task-sidebar__nav-item"
          title={collapsed ? 'Help & Support' : undefined}
        >
          <CircleHelp size={18} />
          <span>Help &amp; Support</span>
        </button>

        <NavLink
          to="/security"
          title={collapsed ? 'Password & Security' : undefined}
          className={({ isActive }) =>
            `task-sidebar__nav-item ${
              isActive ? 'task-sidebar__nav-item--active' : ''
            }`
          }
          onClick={handleNavigation}
        >
          <Settings size={18} />
          <span>Password &amp; Security</span>
        </NavLink>
      </div>
    </aside>
  )
}
