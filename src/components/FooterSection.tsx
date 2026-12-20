import { motion } from 'framer-motion'
import { ArrowRight, Mail, MapPin } from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useStore } from '../context/StoreContext'

const CURRENT_YEAR = new Date().getFullYear()

export function FooterSection() {
  const { openAuthModal, pushToast } = useStore()
  const [email, setEmail] = useState('')

  const handleSubscribe = (e: FormEvent) => {
    e.preventDefault()
    if (!email.trim()) return
    pushToast('You’re on the secret menu list!', 'Use code MASA20 for 20% off your first bag.')
    setEmail('')
  }

  return (
    <footer
      id="footer"
      data-section="footer"
      className="relative pt-24 pb-12 px-4 sm:px-6 text-[#FBF8F3] overflow-hidden border-t border-white/10"
    >
      {/* Continuously breathing warm aurora backdrop */}
      <motion.div
        animate={{ opacity: [0.22, 0.42, 0.22], scale: [1, 1.12, 1] }}
        transition={{ duration: 11, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -bottom-32 left-1/2 -translate-x-1/2 w-[56rem] h-[24rem] rounded-full bg-[#C65D3B]/25 blur-[130px] -z-10 pointer-events-none"
      />

      <div className="mx-auto max-w-6xl">
        <div className="grid lg:grid-cols-12 gap-12 pb-16 border-b border-white/10">
          {/* Newsletter CTA */}
          <div className="lg:col-span-6 space-y-5">
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E07A5F]">
              07 — Seasonal Drops
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl font-medium leading-[1.06]">
              Get first taste of{' '}
              <span className="italic font-normal text-[#E7B59B]">limited menus.</span>
            </h2>
            <p className="text-stone-400 text-sm max-w-md">
              Join our weekly culinary journal for seasonal truffle harvests, secret burger
              drops, and 20% off your first bag with code{' '}
              <span className="font-mono text-[#FBF8F3] px-1.5 py-0.5 rounded bg-white/10">
                MASA20
              </span>
              .
            </p>

            <form
              onSubmit={handleSubscribe}
              className="flex flex-col sm:flex-row gap-2.5 max-w-md pt-1"
            >
              <div className="relative flex-1">
                <Mail className="w-4 h-4 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
                <input
                  type="email"
                  required
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="you@domain.com"
                  className="w-full pl-11 pr-4 py-3.5 rounded-full bg-white/[0.07] border border-white/12 text-sm text-[#FBF8F3] placeholder:text-stone-500 focus:outline-none focus:border-[#E07A5F]"
                />
              </div>
              <motion.button
                whileTap={{ scale: 0.96 }}
                type="submit"
                className="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-[#FBF8F3] text-[#12100E] text-sm font-semibold hover:bg-[#E7B59B] transition-colors cursor-pointer"
              >
                Join List
                <ArrowRight className="w-4 h-4" />
              </motion.button>
            </form>
          </div>

          {/* Links Columns */}
          <div className="lg:col-span-6 grid grid-cols-2 sm:grid-cols-3 gap-8">
            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
                Explore
              </p>
              <ul className="space-y-2.5 text-sm text-stone-300">
                <li>
                  <a href="#spotlight" className="hover:text-white transition-colors">
                    Signatures
                  </a>
                </li>
                <li>
                  <a href="#menu" className="hover:text-white transition-colors">
                    Full Menu
                  </a>
                </li>
                <li>
                  <a href="#craft" className="hover:text-white transition-colors">
                    Wood-Fire Craft
                  </a>
                </li>
                <li>
                  <a href="#reviews" className="hover:text-white transition-colors">
                    Reviews
                  </a>
                </li>
              </ul>
            </div>

            <div className="space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
                Account
              </p>
              <ul className="space-y-2.5 text-sm text-stone-300">
                <li>
                  <button
                    onClick={() => openAuthModal('login')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Sign In
                  </button>
                </li>
                <li>
                  <button
                    onClick={() => openAuthModal('register')}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    Create Account
                  </button>
                </li>
                <li className="text-stone-500 text-xs pt-1">Promo: MASA20</li>
              </ul>
            </div>

            <div className="col-span-2 sm:col-span-1 space-y-3">
              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-stone-400">
                Atelier
              </p>
              <p className="text-sm text-stone-300 flex items-start gap-2">
                <MapPin className="w-4 h-4 text-[#E07A5F] shrink-0 mt-0.5" />
                Jl. Senopati No. 48, South Jakarta
              </p>
              <p className="text-xs text-stone-400">Daily 11:00 — 23:00</p>
              <div className="flex items-center gap-2.5 pt-2">
                <a
                  href="#hero"
                  aria-label="Instagram"
                  className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-stone-300 hover:text-white hover:border-white/35 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                    <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                    <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                  </svg>
                </a>
                <a
                  href="#hero"
                  aria-label="GitHub"
                  className="w-9 h-9 rounded-full border border-white/12 flex items-center justify-center text-stone-300 hover:text-white hover:border-white/35 transition-colors"
                >
                  <svg className="w-4 h-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
                    <path d="M15 22v-4a4.8 4.8 0 0 0-1-3.5c3 0 6-2 6-5.5.08-1.25-.27-2.48-1-3.5.28-1.15.28-2.35 0-3.5 0 0-1 0-3 1.5-2.64-.5-5.36-.5-8 0C6 2 5 2 5 2c-.3 1.15-.3 2.35 0 3.5A5.403 5.403 0 0 0 4 9c0 3.5 3 5.5 6 5.5-.39.49-.68 1.05-.85 1.65-.17.6-.22 1.23-.15 1.85v4" />
                    <path d="M9 18c-4.51 2-5-2-7-2" />
                  </svg>
                </a>
              </div>
            </div>
          </div>
        </div>

        {/* Massive Editorial Wordmark & Copyright */}
        <div className="pt-10 flex flex-col sm:flex-row items-center justify-between gap-4">
          <div className="font-serif text-5xl sm:text-6xl font-semibold tracking-tight leading-none text-[#FBF8F3]/95">
            MASA<span className="text-[#E07A5F]">.</span>
          </div>
          <p className="font-mono text-[11px] text-stone-500 text-center sm:text-right">
            © {CURRENT_YEAR} MASA Minimalist Kitchen — React + TypeScript + Framer Motion Fullstack Portfolio
          </p>
        </div>
      </div>
    </footer>
  )
}
