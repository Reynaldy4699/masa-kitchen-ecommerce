import { AnimatePresence, motion } from 'framer-motion'
import { ArrowDown, ArrowUpRight, Clock, Flame, Sparkles, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from '../context/StoreContext'

const ROTATING_HIGHLIGHTS = [
  'Wood-Fired 450°C Sourdough',
  'Double A4 Wagyu Smash',
  '72-Hour Cold Fermentation',
  'Handmade Black Truffle Pasta',
]

export function HeroSection() {
  const { dishes, addToCart, setSelectedDish } = useStore()
  const [highlightIndex, setHighlightIndex] = useState(0)

  const heroDish = dishes[0]

  useEffect(() => {
    const timer = window.setInterval(() => {
      setHighlightIndex((i) => (i + 1) % ROTATING_HIGHLIGHTS.length)
    }, 3200)
    return () => window.clearInterval(timer)
  }, [])

  const scrollTo = (id: string) => {
    document.getElementById(id)?.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section
      id="hero"
      data-section="hero"
      className="relative min-h-screen flex items-center pt-28 pb-20 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle architectural background grid unique to Hero */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.35] pointer-events-none"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(28,25,23,0.045) 1px, transparent 1px), linear-gradient(to bottom, rgba(28,25,23,0.045) 1px, transparent 1px)',
          backgroundSize: '72px 72px',
          maskImage: 'radial-gradient(ellipse 75% 65% at 50% 45%, black 35%, transparent 100%)',
        }}
      />

      {/* Slowly pulsing editorial halo behind dish */}
      <motion.div
        animate={{ scale: [1, 1.09, 1], opacity: [0.45, 0.72, 0.45] }}
        transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute right-[8%] top-[18%] w-[30rem] h-[30rem] rounded-full bg-gradient-to-tr from-[#E6B89C]/45 via-[#F2D5BE]/35 to-transparent blur-3xl -z-10 pointer-events-none"
      />

      <div className="mx-auto max-w-6xl w-full grid lg:grid-cols-12 gap-12 lg:gap-8 items-center">
        {/* Left Editorial Column */}
        <div className="lg:col-span-6 space-y-7">
          {/* Continuously cycling artisanal pill */}
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="inline-flex items-center gap-2.5 px-4 py-1.5 rounded-full bg-white/75 backdrop-blur-md border border-stone-900/10 shadow-xs"
          >
            <Flame className="w-3.5 h-3.5 text-[#C65D3B]" />
            <div className="h-4 overflow-hidden relative w-52 sm:w-56">
              <AnimatePresence mode="wait">
                <motion.span
                  key={highlightIndex}
                  initial={{ y: 14, opacity: 0 }}
                  animate={{ y: 0, opacity: 1 }}
                  exit={{ y: -14, opacity: 0 }}
                  transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
                  className="absolute inset-0 font-mono text-[11px] tracking-[0.12em] uppercase text-stone-700 flex items-center"
                >
                  {ROTATING_HIGHLIGHTS[highlightIndex]}
                </motion.span>
              </AnimatePresence>
            </div>
          </motion.div>

          {/* Main Display Headline */}
          <div className="space-y-2">
            <motion.h1
              initial={{ opacity: 0, y: 24 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.75, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
              className="font-serif text-[3.4rem] sm:text-[4.6rem] lg:text-[5.25rem] leading-[0.95] tracking-[-0.02em] text-[#1C1917] font-medium"
            >
              Minimalist
              <span className="block italic font-normal text-[#C65D3B]">
                culinary craft,
              </span>
              <span className="block">delivered warm.</span>
            </motion.h1>
          </div>

          <motion.p
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.22 }}
            className="text-stone-600 text-base sm:text-lg leading-relaxed max-w-lg"
          >
            Small-batch smash wagyu burgers, 72-hour wood-fired sourdough pizzas, and
            handmade pasta — crafted to order in our minimalist open kitchen and sealed
            for crisp arrival.
          </motion.p>

          {/* CTAs */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.32 }}
            className="flex flex-wrap items-center gap-3.5 pt-1"
          >
            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('menu')}
              className="group inline-flex items-center gap-2.5 px-7 py-3.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-sm font-medium shadow-[0_14px_30px_rgba(28,25,23,0.18)] cursor-pointer"
            >
              Order From Menu
              <ArrowUpRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
            </motion.button>

            <motion.button
              whileHover={{ scale: 1.02 }}
              whileTap={{ scale: 0.97 }}
              onClick={() => scrollTo('spotlight')}
              className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-stone-900/15 bg-white/60 backdrop-blur-sm text-stone-800 text-sm font-medium hover:bg-white transition-colors cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-[#C65D3B]" />
              Chef Signatures
            </motion.button>
          </motion.div>

          {/* Minimalist Metrics Strip */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.8, delay: 0.45 }}
            className="grid grid-cols-3 gap-6 pt-6 border-t border-stone-900/10 max-w-md"
          >
            <div>
              <p className="font-serif text-3xl text-[#1C1917] font-semibold">450°C</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500 mt-0.5">
                Oak Wood Oven
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#1C1917] font-semibold">18 min</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500 mt-0.5">
                Avg Arrival
              </p>
            </div>
            <div>
              <p className="font-serif text-3xl text-[#1C1917] font-semibold">4.9 ★</p>
              <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-stone-500 mt-0.5">
                2.4k Reviews
              </p>
            </div>
          </motion.div>
        </div>

        {/* Right Living Animated Centerpiece Column */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          {/* Continuously rotating editorial circular stamp */}
          <div className="absolute -top-6 -left-2 sm:left-4 z-20 w-28 h-28 sm:w-32 sm:h-32 pointer-events-none">
            <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
              <defs>
                <path
                  id="masaCirclePath"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#1C1917"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2.4"
              >
                <textPath href="#masaCirclePath">
                  FRESHLY CRAFTED • WOOD FIRED • MASA ATELIER •
                </textPath>
              </text>
            </svg>
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="w-9 h-9 rounded-full bg-[#C65D3B] text-[#FBF8F3] flex items-center justify-center font-serif italic text-base shadow-md">
                M
              </div>
            </div>
          </div>

          {/* Levitating Main Food Frame */}
          <motion.div
            initial={{ opacity: 0, scale: 0.92, y: 24 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            transition={{ duration: 0.9, delay: 0.15, ease: [0.22, 1, 0.36, 1] }}
            className="relative w-full max-w-[490px]"
          >
            <div className="animate-float-organic relative rounded-[2.5rem] overflow-hidden border border-stone-900/10 bg-[#EFE9E0] shadow-[0_32px_80px_rgba(28,25,23,0.16)]">
              <div className="aspect-[4/4.35] overflow-hidden relative">
                <img
                  src={heroDish.image}
                  alt={heroDish.name}
                  className="w-full h-full object-cover animate-ken-burns"
                />
                {/* Soft bottom editorial vignette */}
                <div className="absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1C1917]/80 via-[#1C1917]/30 to-transparent" />

                {/* Interactive Featured Dish Bar */}
                <div className="absolute inset-x-4 bottom-4 rounded-2xl bg-[#FBF8F3]/92 backdrop-blur-md p-4 flex items-center justify-between gap-3 border border-white/60 shadow-lg">
                  <div
                    className="cursor-pointer min-w-0"
                    onClick={() => setSelectedDish(heroDish)}
                  >
                    <p className="font-mono text-[10px] uppercase tracking-[0.15em] text-[#C65D3B]">
                      Today&apos;s Icon
                    </p>
                    <h2 className="font-serif text-xl font-semibold text-[#1C1917] truncate">
                      {heroDish.name}
                    </h2>
                    <p className="text-xs text-stone-500 truncate">
                      Double Wagyu • Black Truffle Aioli
                    </p>
                  </div>
                  <div className="flex items-center gap-2 shrink-0">
                    <span className="font-mono text-sm font-semibold text-[#1C1917]">
                      ${heroDish.price.toFixed(2)}
                    </span>
                    <motion.button
                      whileTap={{ scale: 0.9 }}
                      onClick={() => addToCart(heroDish)}
                      className="px-3.5 py-2 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium hover:bg-[#C65D3B] transition-colors cursor-pointer"
                    >
                      + Add
                    </motion.button>
                  </div>
                </div>
              </div>
            </div>

            {/* Continuously Floating Telemetry Card 1 (Top Right) */}
            <motion.div
              animate={{ y: [0, -10, 0] }}
              transition={{ duration: 4.8, repeat: Infinity, ease: 'easeInOut' }}
              className="hidden sm:flex absolute -right-5 top-10 rounded-2xl bg-white/88 backdrop-blur-md border border-stone-900/10 px-4 py-3 shadow-lg items-center gap-3"
            >
              <div className="w-9 h-9 rounded-full bg-emerald-50 text-emerald-700 flex items-center justify-center">
                <Clock className="w-4 h-4" />
              </div>
              <div>
                <p className="text-xs font-semibold text-stone-900">Hot &amp; Crisp</p>
                <p className="text-[11px] text-stone-500">14 min prep time</p>
              </div>
            </motion.div>

            {/* Continuously Floating Telemetry Card 2 (Middle Left) */}
            <motion.div
              animate={{ y: [0, 10, 0] }}
              transition={{ duration: 5.4, repeat: Infinity, ease: 'easeInOut', delay: 0.6 }}
              className="hidden sm:flex absolute -left-8 bottom-32 rounded-2xl bg-[#1C1917]/92 text-[#FBF8F3] backdrop-blur-md border border-white/10 px-4 py-3 shadow-xl items-center gap-2.5"
            >
              <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
              <div>
                <p className="text-xs font-semibold">4.9 / 5.0</p>
                <p className="text-[10px] text-stone-300">Top Rated Smash</p>
              </div>
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Continuously Bouncing Minimal Scroll Cue */}
      <motion.button
        onClick={() => scrollTo('spotlight')}
        animate={{ y: [0, 7, 0] }}
        transition={{ duration: 2.2, repeat: Infinity, ease: 'easeInOut' }}
        className="hidden md:flex absolute bottom-6 left-1/2 -translate-x-1/2 items-center gap-2 font-mono text-[10px] uppercase tracking-[0.2em] text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
      >
        Scroll to explore
        <ArrowDown className="w-3.5 h-3.5" />
      </motion.button>
    </section>
  )
}
