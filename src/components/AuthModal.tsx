import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  ChefHat,
  Eye,
  EyeOff,
  Lock,
  Sparkles,
  User as UserIcon,
  X,
} from 'lucide-react'
import { useEffect, useState, type FormEvent } from 'react'
import { useStore } from '../context/StoreContext'

const AUTH_SHOWCASE = [
  {
    image: './images/truffle-burger.jpg',
    quote: 'Member-only truffle burger drops every Friday evening.',
    tag: 'Atelier Club',
  },
  {
    image:
      'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1000&q=85',
    quote: 'Track live wood-fired order stages from hearth to doorstep.',
    tag: '72h Sourdough',
  },
  {
    image:
      'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1000&q=85',
    quote: 'Dedicated Admin Console for live kitchen tickets and menu control.',
    tag: 'Kitchen Command',
  },
]

export function AuthModal() {
  const { authModalMode, openAuthModal, closeAuthModal, login, register, backendConnected } =
    useStore()
  const [name, setName] = useState('')
  const [identifier, setIdentifier] = useState('')
  const [password, setPassword] = useState('')
  const [showPassword, setShowPassword] = useState(false)
  const [error, setError] = useState<string | null>(null)
  const [submitting, setSubmitting] = useState(false)
  const [slideIdx, setSlideIdx] = useState(0)

  const isLogin = authModalMode === 'login'

  const switchMode = (tab: 'login' | 'register') => {
    setError(null)
    openAuthModal(tab)
  }

  useEffect(() => {
    if (!authModalMode) return
    const timer = window.setInterval(() => {
      setSlideIdx((prev) => (prev + 1) % AUTH_SHOWCASE.length)
    }, 4400)
    return () => window.clearInterval(timer)
  }, [authModalMode])

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault()
    setError(null)

    if (!isLogin && name.trim().length < 2) {
      setError('Please enter your full name.')
      return
    }
    if (identifier.trim().length < 2) {
      setError('Please enter a valid username or email.')
      return
    }
    if (password.length < 4) {
      setError('Password must be at least 4 characters.')
      return
    }

    setSubmitting(true)
    try {
      if (isLogin) {
        await login(identifier, password)
      } else {
        await register(name, identifier, password)
      }
      setName('')
      setIdentifier('')
      setPassword('')
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Something went wrong.')
    } finally {
      setSubmitting(false)
    }
  }

  const fillDemoAccount = (role: 'user' | 'admin') => {
    openAuthModal('login')
    setIdentifier(role)
    setPassword(role)
    setError(null)
  }

  const currentSlide = AUTH_SHOWCASE[slideIdx]

  return (
    <AnimatePresence>
      {authModalMode && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeAuthModal}
            className="absolute inset-0 bg-[#12100E]/70 backdrop-blur-md"
          />

          {/* Split-screen Minimalist Auth Dialog */}
          <motion.div
            initial={{ opacity: 0, scale: 0.94, y: 20 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.94, y: 20 }}
            transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-4xl rounded-[2.25rem] overflow-hidden bg-[#FBF8F3] text-[#1C1917] shadow-2xl border border-stone-900/12 grid md:grid-cols-12 max-h-[92vh]"
          >
            {/* Close Button */}
            <button
              onClick={closeAuthModal}
              aria-label="Close authentication modal"
              className="absolute top-4 right-4 z-20 w-9 h-9 rounded-full bg-white/85 hover:bg-white border border-stone-900/10 flex items-center justify-center text-stone-700 cursor-pointer"
            >
              <X className="w-4 h-4" />
            </button>

            {/* Left Editorial Visual Panel */}
            <div className="hidden md:flex md:col-span-5 relative overflow-hidden bg-[#1C1917] text-[#FBF8F3] flex-col justify-between p-8">
              <AnimatePresence mode="wait">
                <motion.img
                  key={currentSlide.image}
                  src={currentSlide.image}
                  alt="MASA Culinary Club"
                  initial={{ opacity: 0, scale: 1.08 }}
                  animate={{ opacity: 0.72, scale: 1 }}
                  exit={{ opacity: 0 }}
                  transition={{ duration: 0.9 }}
                  className="absolute inset-0 w-full h-full object-cover"
                />
              </AnimatePresence>
              <div className="absolute inset-0 bg-gradient-to-t from-[#14110F] via-[#14110F]/45 to-[#14110F]/35" />

              <div className="relative z-10 flex items-center justify-between">
                <span className="font-serif text-2xl font-semibold tracking-tight">
                  MASA<span className="text-[#E07A5F]">.</span>
                </span>
                <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-1 rounded-full bg-white/12 backdrop-blur-md">
                  {currentSlide.tag}
                </span>
              </div>

              <div className="relative z-10 space-y-4">
                <AnimatePresence mode="wait">
                  <motion.p
                    key={currentSlide.quote}
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: -10 }}
                    transition={{ duration: 0.45 }}
                    className="font-serif text-2xl leading-snug text-[#FBF8F3]"
                  >
                    &ldquo;{currentSlide.quote}&rdquo;
                  </motion.p>
                </AnimatePresence>

                <div className="flex items-center gap-1.5">
                  {AUTH_SHOWCASE.map((_, i) => (
                    <span
                      key={i}
                      className={`h-1 rounded-full transition-all duration-500 ${
                        i === slideIdx ? 'w-7 bg-[#E07A5F]' : 'w-2 bg-white/35'
                      }`}
                    />
                  ))}
                </div>
              </div>
            </div>

            {/* Right Minimalist Form Panel */}
            <div className="md:col-span-7 p-7 sm:p-10 overflow-y-auto flex flex-col justify-center">
              {/* Animated Login / Register Pill Switcher */}
              <div className="inline-flex p-1 rounded-full bg-stone-900/[0.06] w-full max-w-[260px] mb-6">
                {(['login', 'register'] as const).map((tab) => {
                  const active = authModalMode === tab
                  return (
                    <button
                      key={tab}
                      type="button"
                      onClick={() => switchMode(tab)}
                      className={`relative flex-1 py-2 rounded-full text-xs font-semibold transition-colors cursor-pointer ${
                        active ? 'text-[#FBF8F3]' : 'text-stone-600 hover:text-stone-900'
                      }`}
                    >
                      {active && (
                        <motion.span
                          layoutId="authTabPill"
                          transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                          className="absolute inset-0 rounded-full bg-[#1C1917] shadow-xs"
                        />
                      )}
                      <span className="relative z-10">
                        {tab === 'login' ? 'Sign In' : 'Create Account'}
                      </span>
                    </button>
                  )
                })}
              </div>

              <div className="mb-5">
                <h2 className="font-serif text-3xl sm:text-4xl font-medium">
                  {isLogin ? 'Welcome back' : 'Join the table'}
                </h2>
                <p className="text-sm text-stone-500 mt-1">
                  {isLogin
                    ? 'Sign in as a Customer (user) or Kitchen Admin (admin).'
                    : 'Create your minimalist kitchen member account in seconds.'}
                </p>
              </div>

              {/* Quick Demo Role Pills (Sign In mode) */}
              {isLogin && (
                <div className="grid grid-cols-2 gap-2.5 mb-5">
                  <button
                    type="button"
                    onClick={() => fillDemoAccount('user')}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-white border border-stone-900/12 hover:border-[#C65D3B] transition-colors text-left cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-stone-100 text-stone-700 flex items-center justify-center shrink-0">
                      <Sparkles className="w-3.5 h-3.5 text-[#C65D3B]" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold text-stone-900">User Portal</p>
                      <p className="font-mono text-[10px] text-stone-500">user / user</p>
                    </div>
                  </button>
                  <button
                    type="button"
                    onClick={() => fillDemoAccount('admin')}
                    className="flex items-center gap-2.5 px-3.5 py-2.5 rounded-2xl bg-[#1C1917] text-[#FBF8F3] border border-stone-900 hover:bg-stone-800 transition-colors text-left cursor-pointer"
                  >
                    <span className="w-7 h-7 rounded-full bg-[#C65D3B] text-white flex items-center justify-center shrink-0">
                      <ChefHat className="w-3.5 h-3.5" />
                    </span>
                    <div className="min-w-0">
                      <p className="text-xs font-semibold">Admin Console</p>
                      <p className="font-mono text-[10px] text-stone-300">admin / admin</p>
                    </div>
                  </button>
                </div>
              )}

              {/* Form */}
              <form onSubmit={handleSubmit} className="space-y-4">
                <AnimatePresence initial={false}>
                  {!isLogin && (
                    <motion.div
                      initial={{ opacity: 0, height: 0 }}
                      animate={{ opacity: 1, height: 'auto' }}
                      exit={{ opacity: 0, height: 0 }}
                      className="overflow-hidden"
                    >
                      <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                        Full Name
                      </label>
                      <div className="relative">
                        <UserIcon className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                        <input
                          type="text"
                          required={!isLogin}
                          value={name}
                          onChange={(e) => setName(e.target.value)}
                          placeholder="Reynaldy Pratama"
                          className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-stone-900/12 text-sm focus:outline-none focus:border-[#C65D3B] transition-colors"
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                    Username or Email
                  </label>
                  <div className="relative">
                    <UserIcon className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type="text"
                      required
                      value={identifier}
                      onChange={(e) => setIdentifier(e.target.value)}
                      placeholder={isLogin ? 'user or admin' : 'username or you@domain.com'}
                      className="w-full pl-11 pr-4 py-3 rounded-2xl bg-white border border-stone-900/12 text-sm focus:outline-none focus:border-[#C65D3B] transition-colors"
                    />
                  </div>
                </div>

                <div>
                  <label className="block font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500 mb-1.5">
                    Password
                  </label>
                  <div className="relative">
                    <Lock className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                    <input
                      type={showPassword ? 'text' : 'password'}
                      required
                      value={password}
                      onChange={(e) => setPassword(e.target.value)}
                      placeholder={isLogin ? 'user or admin' : 'At least 4 characters'}
                      className="w-full pl-11 pr-11 py-3 rounded-2xl bg-white border border-stone-900/12 text-sm focus:outline-none focus:border-[#C65D3B] transition-colors"
                    />
                    <button
                      type="button"
                      onClick={() => setShowPassword((v) => !v)}
                      aria-label={showPassword ? 'Hide password' : 'Show password'}
                      className="absolute right-3.5 top-1/2 -translate-y-1/2 text-stone-400 hover:text-stone-700 cursor-pointer"
                    >
                      {showPassword ? (
                        <EyeOff className="w-4 h-4" />
                      ) : (
                        <Eye className="w-4 h-4" />
                      )}
                    </button>
                  </div>
                </div>

                {error && (
                  <motion.p
                    initial={{ opacity: 0, y: -4 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="text-xs text-rose-700 bg-rose-50 border border-rose-200 rounded-xl px-3.5 py-2.5"
                  >
                    {error}
                  </motion.p>
                )}

                <motion.button
                  whileTap={{ scale: 0.98 }}
                  disabled={submitting}
                  type="submit"
                  className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#C65D3B] transition-colors disabled:opacity-60 cursor-pointer"
                >
                  {submitting
                    ? isLogin
                      ? 'Signing in...'
                      : 'Creating account...'
                    : isLogin
                      ? 'Sign In to MASA'
                      : 'Create Account'}
                  {!submitting && <ArrowRight className="w-4 h-4" />}
                </motion.button>
              </form>

              <p className="mt-5 text-[11px] font-mono text-stone-400 text-center">
                Mode:{' '}
                {backendConnected
                  ? 'Connected to local Node API (/api/auth)'
                  : 'Standalone Frontend Mode (GitHub Pages Ready)'}
              </p>
            </div>
          </motion.div>
        </div>
      )}
    </AnimatePresence>
  )
}
