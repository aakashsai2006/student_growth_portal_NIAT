import { useState, useRef, useEffect } from 'react'
import { useTheme } from '../context/ThemeContext'

interface AdminNavbarProps {
  selectedSection: string
  onSectionChange: (section: string) => void
}

const AdminNavbar = ({ selectedSection, onSectionChange }: AdminNavbarProps) => {
  const sections = ['IB-1', 'IB-2', 'IB-3', 'IB-4', 'IB-5', 'IB-6', 'S1', 'S2', 'S3', 'S4', 'S5', 'S10', 'S11', 'S12']
  const { theme, setTheme } = useTheme()
  const [showMenu, setShowMenu] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  // Close menu when clicking outside
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(event.target as Node)) {
        setShowMenu(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    localStorage.removeItem('nxtwave_admin')
    window.location.href = '/'
  }

  return (
    <nav className="bg-white/80 dark:bg-gray-900/80 backdrop-blur-md shadow-sm sticky top-0 z-50 border-b border-gray-200 dark:border-gray-700 px-6 py-4 transition-colors">
      <div className="flex items-center justify-between">
        {/* Left Section */}
        <div className="flex items-center gap-3">
          {/* Logo */}
          <img
            src="https://res.cloudinary.com/dubzowouz/image/upload/v1770234124/mFIkzYPq6RfSy0if-b9eU2cfQbCC1aER3bxSxZr9Z1_H48qDgvpmjXQLHif-TI3zviRZmOsv_Q_s900-c-k-c0x00ffffff-no-rj_vxmal3.jpg"
            alt="NIAT Logo"
            className="w-10 h-10 rounded-xl shadow-md object-cover"
          />
          <div>
            <h1 className="text-lg font-bold text-gray-800 dark:text-white">
              NIAT Admin Dashboard
            </h1>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex items-center gap-3">
          {/* Section Selector */}
          <div className="relative">
            <select
              value={selectedSection}
              onChange={(e) => onSectionChange(e.target.value)}
              className="appearance-none px-4 py-2 pr-8 bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300 rounded-lg text-sm font-medium cursor-pointer focus:outline-none focus:ring-2 focus:ring-sky-500"
            >
              {sections.map((section) => (
                <option key={section} value={section}>
                  {section}
                </option>
              ))}
            </select>
            <div className="absolute inset-y-0 right-0 pr-2 flex items-center pointer-events-none">
              <svg className="w-4 h-4 text-sky-700 dark:text-sky-300" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
              </svg>
            </div>
          </div>
          {/* Profile Menu */}
          <div className="relative" ref={menuRef}>
            <button
              onClick={() => setShowMenu(!showMenu)}
              className="w-10 h-10 rounded-xl bg-gradient-to-br from-sky-400 to-blue-500 flex items-center justify-center text-white font-semibold shadow-md hover:shadow-lg transition-shadow"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5.121 17.804A13.937 13.937 0 0112 16c2.5 0 4.847.655 6.879 1.804M15 10a3 3 0 11-6 0 3 3 0 016 0zm6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </button>

            {/* Dropdown Menu */}
            {showMenu && (
              <div className="absolute right-0 mt-2 w-56 bg-white dark:bg-gray-800 rounded-xl shadow-xl border border-gray-100 dark:border-gray-700 py-2 z-50">
                {/* Admin Label */}
                <div className="px-4 py-2 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-sm font-semibold text-gray-800 dark:text-white">Admin</p>
                  <p className="text-xs text-gray-500 dark:text-gray-400">Administrator Account</p>
                </div>

                {/* Theme Toggle */}
                <div className="px-4 py-3 border-b border-gray-100 dark:border-gray-700">
                  <p className="text-xs font-medium text-gray-500 dark:text-gray-400 mb-2">Theme</p>
                  <div className="flex gap-1">
                    <button
                      onClick={() => setTheme('light')}
                      className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        theme === 'light'
                          ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      ☀️ Light
                    </button>
                    <button
                      onClick={() => setTheme('dark')}
                      className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        theme === 'dark'
                          ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      🌙 Dark
                    </button>
                    <button
                      onClick={() => setTheme('system')}
                      className={`flex-1 px-3 py-1.5 text-xs font-medium rounded-lg transition-colors ${
                        theme === 'system'
                          ? 'bg-sky-100 dark:bg-sky-900/50 text-sky-700 dark:text-sky-300'
                          : 'text-gray-600 dark:text-gray-400 hover:bg-gray-100 dark:hover:bg-gray-700'
                      }`}
                    >
                      💻 Auto
                    </button>
                  </div>
                </div>

                {/* Logout */}
                <button
                  onClick={handleLogout}
                  className="w-full px-4 py-2.5 text-left text-sm text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-900/30 flex items-center gap-2 transition-colors"
                >
                  <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1" />
                  </svg>
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </nav>
  )
}

export default AdminNavbar
