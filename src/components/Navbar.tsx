import { AnimatePresence, motion } from 'framer-motion'
import {
  ChefHat,
  LayoutDashboard,
  LogOut,
  Menu,
  ShoppingBag,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from '../context/StoreContext'

const NAV_LINKS = [
  { id: 'spotlight', label: 'Signatures' },
  { id: 'menu', label: 'Menu' },
  { id: 'craft', label: 'Craft' },
  { id: 'experience', label: 'Ritual' },
  { id: 'reviews', label: 'Voices' },
]

export function Navbar() {
  const {
    cartCount,
    setCartOpen,
    user,
    logout,
    openAuthModal,
    setActivePortal,
    currentTheme,
    backendConnected,
  } = useStore()
  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [userDropdownOpen, setUserDropdownOpen] = useState(false)

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 28)
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  const isDark = currentTheme.isDark

  const navLinkClick = (id: string) => {
    setMobileMenuOpen(false)
    const el = document.getElementById(id)
    if (el) el.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <header className="fixed top-0 inset-x-0 z-40 px-4 sm:px-6 pt-4 pointer-events-none">
      <div
        className={`pointer-events-auto mx-auto max-w-6xl rounded-full transition-all duration-500 border ${
          scrolled
            ? isDark
              ? 'bg-[#181412]/80 border-white/12 text-[#FBF8F3] shadow-[0_12px_40px_rgba(0,0,0,0.35)] backdrop-blur-xl'
              : 'bg-[#FBF8F3]/82 border-stone-900/10 text-[#1C1917] shadow-[0_10px_32px_rgba(28,25,23,0.08)] backdrop-blur-xl'
            : isDark
              ? 'bg-transparent border-transparent text-[#FBF8F3]'
              : 'bg-transparent border-transparent text-[#1C1917]'
        }`}
      >
        <div className="flex items-center justify-between px-4 sm:px-6 h-15">
          {/* Brand Wordmark */}
          <a
            href="#hero"
            onClick={(e) => {
              e.preventDefault()
              navLinkClick('hero')
            }}
            className="flex items-center gap-2.5 group"
          >
            <span className="font-serif text-2xl sm:text-[26px] font-semibold tracking-tight leading-none">
              MASA<span style={{ color: currentTheme.accent }}>.</span>
            </span>
            <span
              className={`hidden sm:inline-flex items-center gap-1.5 font-mono text-[10px] tracking-[0.16em] uppercase px-2.5 py-0.5 rounded-full border transition-colors duration-500 ${
                isDark
                  ? 'border-white/15 bg-white/5 text-stone-300'
                  : 'border-stone-900/12 bg-stone-900/[0.03] text-stone-600'
              }`}
            >
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              {backendConnected ? 'Fullstack Live' : 'Kitchen Open'}
            </span>
          </a>

          {/* Center Navigation */}
          <nav className="hidden md:flex items-center gap-7">
            {NAV_LINKS.map((link) => (
              <button
                key={link.id}
                onClick={() => navLinkClick(link.id)}
                className={`text-[13px] font-medium tracking-wide transition-opacity hover:opacity-100 cursor-pointer ${
                  isDark ? 'text-stone-200/80' : 'text-stone-700/80'
                }`}
              >
                {link.label}
              </button>
            ))}
          </nav>

          {/* Right Actions: Auth & Cart */}
          <div className="flex items-center gap-2 sm:gap-3">
            {user ? (
              <div className="relative">
                <button
                  onClick={() => setUserDropdownOpen((o) => !o)}
                  className={`flex items-center gap-2 pl-1.5 pr-3 py-1 rounded-full border transition-colors cursor-pointer ${
                    isDark
                      ? 'border-white/15 bg-white/8 hover:bg-white/15 text-[#FBF8F3]'
                      : 'border-stone-900/12 bg-white/80 hover:bg-white text-stone-900'
                  }`}
                >
                  <span
                    className="w-7 h-7 rounded-full flex items-center justify-center text-[11px] font-semibold text-[#FBF8F3]"
                    style={{ backgroundColor: currentTheme.accent }}
                  >
                    {user.avatarInitials}
                  </span>
                  <span className="hidden sm:inline text-xs font-medium max-w-[90px] truncate">
                    {user.name.split(' ')[0]}
                  </span>
                </button>

                <AnimatePresence>
                  {userDropdownOpen && (
                    <motion.div
                      initial={{ opacity: 0, y: 8, scale: 0.96 }}
                      animate={{ opacity: 1, y: 0, scale: 1 }}
                      exit={{ opacity: 0, y: 8, scale: 0.96 }}
                      transition={{ duration: 0.18 }}
                      className="absolute right-0 mt-2 w-56 rounded-2xl bg-[#FBF8F3] text-stone-900 border border-stone-200 shadow-xl p-3 z-50"
                    >
                      <div className="pb-2.5 mb-2.5 border-b border-stone-200/80">
                        <p className="text-sm font-semibold truncate">{user.name}</p>
                        <p className="text-xs text-stone-500 truncate">@{user.username}</p>
                        <span
                          className={`mt-1.5 inline-flex items-center gap-1 text-[10px] font-mono uppercase tracking-wider px-2 py-0.5 rounded-full ${
                            user.role === 'admin'
                              ? 'text-[#C65D3B] bg-orange-50'
                              : 'text-emerald-700 bg-emerald-50'
                          }`}
                        >
                          {user.role === 'admin' ? (
                            <ChefHat className="w-2.5 h-2.5" />
                          ) : (
                            <Sparkles className="w-2.5 h-2.5" />
                          )}
                          {user.role === 'admin' ? 'Admin Console' : 'Atelier Member'}
                        </span>
                      </div>
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false)
                          setActivePortal(user.role === 'admin' ? 'admin' : 'user')
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-semibold text-stone-900 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer mb-1"
                      >
                        <LayoutDashboard className="w-3.5 h-3.5 text-[#C65D3B]" />
                        {user.role === 'admin' ? 'Open Admin Console' : 'Open Member Portal'}
                      </button>
                      <button
                        onClick={() => {
                          setUserDropdownOpen(false)
                          logout()
                        }}
                        className="w-full flex items-center gap-2 px-2.5 py-2 text-xs font-medium text-stone-600 hover:bg-stone-100 rounded-xl transition-colors cursor-pointer"
                      >
                        <LogOut className="w-3.5 h-3.5" />
                        Sign Out
                      </button>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            ) : (
              <div className="hidden sm:flex items-center gap-1.5">
                <button
                  onClick={() => openAuthModal('login')}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-colors cursor-pointer ${
                    isDark
                      ? 'text-stone-200 hover:bg-white/10'
                      : 'text-stone-700 hover:bg-stone-900/5'
                  }`}
                >
                  Sign In
                </button>
                <button
                  onClick={() => openAuthModal('register')}
                  className={`px-4 py-1.5 rounded-full text-xs font-medium transition-all cursor-pointer ${
                    isDark
                      ? 'bg-[#FBF8F3] text-[#1C1917] hover:bg-stone-200'
                      : 'bg-[#1C1917] text-[#FBF8F3] hover:bg-stone-800'
                  }`}
                >
                  Join
                </button>
              </div>
            )}

            {/* Mobile Auth Icon */}
            {!user && (
              <button
                onClick={() => openAuthModal('login')}
                aria-label="Sign In"
                className={`sm:hidden p-2 rounded-full border cursor-pointer ${
                  isDark
                    ? 'border-white/15 bg-white/10 text-[#FBF8F3]'
                    : 'border-stone-900/12 bg-white/70 text-stone-900'
                }`}
              >
                <UserIcon className="w-4 h-4" />
              </button>
            )}

            {/* Shopping Bag Button */}
            <motion.button
              whileTap={{ scale: 0.94 }}
              onClick={() => setCartOpen(true)}
              aria-label="Open shopping bag"
              className={`relative flex items-center gap-2 px-3.5 py-2 rounded-full border transition-colors cursor-pointer ${
                isDark
                  ? 'border-white/15 bg-white/10 hover:bg-white/20 text-[#FBF8F3]'
                  : 'border-stone-900/12 bg-white/85 hover:bg-white text-stone-900 shadow-xs'
              }`}
            >
              <ShoppingBag className="w-4 h-4" />
              <span className="hidden sm:inline text-xs font-medium">Bag</span>
              <AnimatePresence mode="popLayout">
                {cartCount > 0 && (
                  <motion.span
                    key={cartCount}
                    initial={{ scale: 0.5, opacity: 0 }}
                    animate={{ scale: 1, opacity: 1 }}
                    exit={{ scale: 0.5, opacity: 0 }}
                    className="min-w-5 h-5 px-1.5 rounded-full text-[10px] font-semibold flex items-center justify-center text-[#FBF8F3]"
                    style={{ backgroundColor: currentTheme.accent }}
                  >
                    {cartCount}
                  </motion.span>
                )}
              </AnimatePresence>
            </motion.button>

            {/* Mobile menu toggle */}
            <button
              onClick={() => setMobileMenuOpen((o) => !o)}
              aria-label="Toggle menu"
              className="md:hidden p-2 rounded-full cursor-pointer"
            >
              {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>
        </div>
      </div>

      {/* Mobile Dropdown Drawer */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            className="pointer-events-auto md:hidden mt-2 mx-auto max-w-6xl rounded-3xl bg-[#FBF8F3]/95 backdrop-blur-xl border border-stone-200 shadow-2xl p-5 text-stone-900"
          >
            <div className="flex flex-col gap-3">
              {NAV_LINKS.map((link) => (
                <button
                  key={link.id}
                  onClick={() => navLinkClick(link.id)}
                  className="text-left text-base font-medium py-1.5 text-stone-800 hover:text-[#C65D3B]"
                >
                  {link.label}
                </button>
              ))}
              {!user && (
                <div className="pt-3 mt-2 border-t border-stone-200 flex gap-2">
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openAuthModal('login')
                    }}
                    className="flex-1 py-2.5 rounded-full border border-stone-300 text-xs font-semibold"
                  >
                    Sign In
                  </button>
                  <button
                    onClick={() => {
                      setMobileMenuOpen(false)
                      openAuthModal('register')
                    }}
                    className="flex-1 py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-semibold"
                  >
                    Create Account
                  </button>
                </div>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </header>
  )
}
