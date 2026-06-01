import { useState, useEffect, useRef } from 'react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { BarChart2, Moon, Sun, Menu, X, User, LogOut, History, ChevronDown } from 'lucide-react'
import { motion, AnimatePresence } from 'framer-motion'
import { logout } from '../utils/api'

export default function Navbar({ isDarkMode, toggleTheme }) {
  const location  = useLocation()
  const navigate  = useNavigate()
  const [mobileOpen, setMobileOpen] = useState(false)
  const [dropdownOpen, setDropdownOpen] = useState(false)
  const dropdownRef = useRef(null)

  // Auth states
  const [isLoggedIn, setIsLoggedIn] = useState(() => !!localStorage.getItem('token'))
  const [userEmail, setUserEmail] = useState(() => localStorage.getItem('userEmail') || '')

  // Reactive listener to auth changes
  useEffect(() => {
    const handleAuthChange = () => {
      setIsLoggedIn(!!localStorage.getItem('token'))
      setUserEmail(localStorage.getItem('userEmail') || '')
    }
    window.addEventListener('authChange', handleAuthChange)
    return () => window.removeEventListener('authChange', handleAuthChange)
  }, [])

  // Close dropdown when clicking outside
  useEffect(() => {
    function handleClickOutside(event) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setDropdownOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleLogout = () => {
    logout()
    setDropdownOpen(false)
    setMobileOpen(false)
    window.dispatchEvent(new Event('authChange'))
    navigate('/')
  }

  const goScanner = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    if (location.pathname !== '/') {
      navigate('/')
      setTimeout(() => document.querySelector('#scanner')?.scrollIntoView({ behavior: 'smooth' }), 150)
    } else {
      document.querySelector('#scanner')?.scrollIntoView({ behavior: 'smooth' })
    }
  }

  const goHome = (e) => {
    e.preventDefault()
    setMobileOpen(false)
    if (location.pathname !== '/') { navigate('/') }
    else { window.scrollTo({ top: 0, behavior: 'smooth' }) }
  }

  const links = [
    { label: 'Home',     action: goHome,    isActive: location.pathname === '/' },
    { label: 'Scanner',  action: goScanner, isActive: false },
    { label: 'About Us', action: null,       to: '/about', isActive: location.pathname === '/about' },
  ]

  if (isLoggedIn) {
    links.push({ label: 'Riwayat', action: null, to: '/history', isActive: location.pathname === '/history' })
  }

  return (
    <header className="glass-nav fixed top-0 w-full z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2.5 shrink-0">
          <div className="w-8 h-8 bg-[#2563eb] rounded-xl flex items-center justify-center shadow-[0_4px_12px_rgba(37,99,235,0.4)]">
            <BarChart2 size={16} className="text-white" strokeWidth={2.5} />
          </div>
          <span className="font-display font-bold text-gray-900 dark:text-white text-[17px] leading-none">
            Career Path <span className="text-[#2563eb] dark:text-blue-400">AI</span>
          </span>
        </Link>

        {/* Desktop nav */}
        <nav className="hidden md:flex items-center gap-10">
          {links.map(item => (
            item.to ? (
              <Link
                key={item.label} to={item.to}
                className={`relative ${item.isActive ? 'nav-link-active' : 'nav-link'}`}
              >
                {item.label}
                {item.isActive && (
                  <motion.span layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#2563eb] dark:bg-blue-400 rounded-full" />
                )}
              </Link>
            ) : (
              <a key={item.label} href="#" onClick={item.action}
                className={`relative ${item.isActive ? 'nav-link-active' : 'nav-link'}`}>
                {item.label}
                {item.isActive && (
                  <motion.span layoutId="nav-indicator"
                    className="absolute -bottom-1 left-0 right-0 h-[2px] bg-[#2563eb] dark:bg-blue-400 rounded-full" />
                )}
              </a>
            )
          ))}
        </nav>

        {/* Right: theme + auth + hamburger */}
        <div className="flex items-center gap-2 relative">
          
          {/* Theme button */}
          <button onClick={toggleTheme}
            className="w-9 h-9 flex items-center justify-center rounded-xl
                       bg-white/40 dark:bg-white/10 backdrop-blur-md
                       border border-white/50 dark:border-white/15
                       hover:bg-white/60 dark:hover:bg-white/20 transition-all duration-200"
            aria-label="Toggle dark mode">
            {isDarkMode ? <Sun size={15} className="text-yellow-400" /> : <Moon size={15} className="text-gray-500" />}
          </button>

          {/* Authentication Section (Desktop) */}
          <div className="hidden md:block">
            {isLoggedIn ? (
              <div className="relative" ref={dropdownRef}>
                <button
                  onClick={() => setDropdownOpen(d => !d)}
                  className="flex items-center gap-2 px-3.5 py-1.5 rounded-xl
                             bg-white/40 dark:bg-white/10 backdrop-blur-md
                             border border-white/50 dark:border-white/15
                             hover:bg-white/60 dark:hover:bg-white/20 transition-all duration-200"
                >
                  <div className="w-5 h-5 rounded-full bg-blue-600 flex items-center justify-center text-[10px] text-white font-bold uppercase">
                    {userEmail ? userEmail[0] : 'U'}
                  </div>
                  <span className="text-xs font-semibold text-gray-700 dark:text-gray-200 max-w-[100px] truncate">
                    {userEmail}
                  </span>
                  <ChevronDown size={12} className={`text-gray-400 transition-transform ${dropdownOpen ? 'rotate-180' : ''}`} />
                </button>

                {/* Dropdown Menu */}
                <AnimatePresence>
                  {dropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 10, scale: 0.95 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 10, scale: 0.95 }}
                      transition={{ duration: 0.15 }}
                      className="absolute right-0 mt-2 w-48 rounded-2xl p-1.5
                                 bg-white/90 dark:bg-gray-950/90 backdrop-blur-xl
                                 border border-white/60 dark:border-white/10
                                 shadow-xl dark:shadow-[0_10px_30px_rgba(0,0,0,0.4)]
                                 z-50"
                    >
                      <div className="px-3 py-2 border-b border-gray-100 dark:border-white/5 mb-1 text-[10px] font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider truncate">
                        {userEmail}
                      </div>
                      <Link
                        to="/history"
                        onClick={() => setDropdownOpen(false)}
                        className="flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-gray-600 dark:text-gray-300 hover:bg-gray-50 dark:hover:bg-white/10 transition-colors"
                      >
                        <History size={14} />
                        <span>Riwayat Analisis</span>
                      </Link>
                      <button
                        onClick={handleLogout}
                        className="w-full flex items-center gap-2 px-3 py-2 rounded-xl text-xs font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                      >
                        <LogOut size={14} />
                        <span>Keluar</span>
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <Link
                to="/login"
                className="btn-glass flex items-center gap-1.5 px-4 py-1.5 text-xs font-semibold"
              >
                <User size={13} />
                <span>Masuk</span>
              </Link>
            )}
          </div>

          {/* Hamburger — mobile only */}
          <button
            onClick={() => setMobileOpen(o => !o)}
            className="md:hidden w-9 h-9 flex items-center justify-center rounded-xl
                       bg-white/40 dark:bg-white/10 backdrop-blur-md
                       border border-white/50 dark:border-white/15
                       hover:bg-white/60 dark:hover:bg-white/20 transition-all duration-200"
            aria-label="Toggle menu">
            {mobileOpen ? <X size={16} className="text-gray-600 dark:text-gray-300" /> : <Menu size={16} className="text-gray-600 dark:text-gray-300" />}
          </button>
        </div>
      </div>

      {/* Mobile dropdown */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            transition={{ duration: 0.25, ease: 'easeInOut' }}
            className="md:hidden overflow-hidden bg-white/80 dark:bg-gray-950/90 backdrop-blur-xl border-t border-white/30 dark:border-white/10"
          >
            <div className="px-4 py-3 flex flex-col gap-1">
              {links.map(item => (
                item.to ? (
                  <Link
                    key={item.label} to={item.to}
                    onClick={() => setMobileOpen(false)}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-colors ${
                      item.isActive
                        ? 'bg-blue-50/80 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50/80 dark:hover:bg-white/10'
                    }`}
                  >{item.label}</Link>
                ) : (
                  <a key={item.label} href="#" onClick={item.action}
                    className={`px-4 py-3 rounded-xl text-sm font-semibold tracking-wide transition-colors ${
                      item.isActive
                        ? 'bg-blue-50/80 dark:bg-blue-900/30 text-[#2563eb] dark:text-blue-400'
                        : 'text-gray-600 dark:text-gray-300 hover:bg-gray-50/80 dark:hover:bg-white/10'
                    }`}
                  >{item.label}</a>
                )
              ))}

              {/* Mobile Auth options */}
              <div className="border-t border-gray-100 dark:border-white/5 my-2 pt-2">
                {isLoggedIn ? (
                  <div className="space-y-1">
                    <div className="px-4 py-2 text-xs font-bold text-gray-400 dark:text-gray-500 uppercase tracking-wider truncate">
                      {userEmail}
                    </div>
                    <button
                      onClick={handleLogout}
                      className="w-full flex items-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold text-red-600 dark:text-red-400 hover:bg-red-50 dark:hover:bg-red-500/10 transition-colors"
                    >
                      <LogOut size={16} />
                      <span>Keluar</span>
                    </button>
                  </div>
                ) : (
                  <Link
                    to="/login"
                    onClick={() => setMobileOpen(false)}
                    className="flex items-center justify-center gap-2 px-4 py-3 rounded-xl text-sm font-semibold bg-blue-600 text-white shadow-lg shadow-blue-500/25 hover:bg-blue-700 transition"
                  >
                    <User size={16} />
                    <span>Masuk / Registrasi</span>
                  </Link>
                )}
              </div>

            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
