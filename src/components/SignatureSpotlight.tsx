import { AnimatePresence, motion } from 'framer-motion'
import { ChevronLeft, ChevronRight, Pause, Play, Plus, SlidersHorizontal, Star } from 'lucide-react'
import { useEffect, useState } from 'react'
import { useStore } from '../context/StoreContext'

const AUTO_CYCLE_MS = 5500

export function SignatureSpotlight() {
  const { dishes, addToCart, setSelectedDish } = useStore()
  const featured = dishes.filter((d) => d.featured)
  const [activeIdx, setActiveIdx] = useState(0)
  const [paused, setPaused] = useState(false)

  useEffect(() => {
    if (paused || featured.length <= 1) return
    const timer = window.setInterval(() => {
      setActiveIdx((prev) => (prev + 1) % featured.length)
    }, AUTO_CYCLE_MS)
    return () => window.clearInterval(timer)
  }, [paused, featured.length])

  const activeDish = featured[activeIdx] || dishes[0]

  const goPrev = () => setActiveIdx((prev) => (prev - 1 + featured.length) % featured.length)
  const goNext = () => setActiveIdx((prev) => (prev + 1) % featured.length)

  return (
    <section
      id="spotlight"
      data-section="spotlight"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Distinctive subtle botanical wave backdrop unique to Spotlight */}
      <svg
        className="absolute inset-0 w-full h-full -z-10 opacity-[0.22] pointer-events-none"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 700"
      >
        <motion.path
          d="M0,180 C360,290 720,80 1080,210 C1260,275 1380,220 1440,190"
          fill="none"
          stroke="#3F624D"
          strokeWidth="1.2"
          animate={{
            d: [
              'M0,180 C360,290 720,80 1080,210 C1260,275 1380,220 1440,190',
              'M0,220 C360,120 720,300 1080,160 C1260,110 1380,250 1440,220',
              'M0,180 C360,290 720,80 1080,210 C1260,275 1380,220 1440,190',
            ],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0,520 C420,400 840,610 1440,470"
          fill="none"
          stroke="#3F624D"
          strokeWidth="1"
          animate={{
            d: [
              'M0,520 C420,400 840,610 1440,470',
              'M0,470 C420,580 840,390 1440,530',
              'M0,520 C420,400 840,610 1440,470',
            ],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      <div className="mx-auto max-w-6xl">
        {/* Section Header */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6 mb-12">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.2em] text-[#3F624D] mb-3">
              02 — Auto-Rotating Showcase
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917] font-medium leading-[1.05]">
              House <span className="italic font-normal">Signatures</span>
            </h2>
          </div>

          {/* Controls */}
          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setPaused((p) => !p)}
              aria-label={paused ? 'Resume auto rotation' : 'Pause auto rotation'}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-stone-900/15 bg-white/70 text-xs font-mono text-stone-700 hover:bg-white transition-colors cursor-pointer"
            >
              {paused ? <Play className="w-3.5 h-3.5" /> : <Pause className="w-3.5 h-3.5" />}
              {paused ? 'Paused' : 'Live Cycle'}
            </button>
            <button
              onClick={goPrev}
              aria-label="Previous signature dish"
              className="w-10 h-10 rounded-full border border-stone-900/15 bg-white/75 flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronLeft className="w-4 h-4" />
            </button>
            <button
              onClick={goNext}
              aria-label="Next signature dish"
              className="w-10 h-10 rounded-full border border-stone-900/15 bg-white/75 flex items-center justify-center hover:bg-white transition-colors cursor-pointer"
            >
              <ChevronRight className="w-4 h-4" />
            </button>
          </div>
        </div>

        {/* Morphing Spotlight Card (changes tint per dish!) */}
        <motion.div
          animate={{ backgroundColor: activeDish.spotlightBg || '#EFE7DD' }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
          className="rounded-[2.5rem] border border-stone-900/10 p-6 sm:p-10 lg:p-12 shadow-[0_24px_70px_rgba(28,25,23,0.08)] overflow-hidden relative"
        >
          <div className="grid lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Rotating Dish Visual */}
            <div className="lg:col-span-6 relative">
              <div className="relative aspect-[4/3.2] rounded-[2rem] overflow-hidden shadow-xl bg-stone-200">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={activeDish.id}
                    src={activeDish.image}
                    alt={activeDish.name}
                    initial={{ opacity: 0, scale: 1.08, rotate: -2 }}
                    animate={{ opacity: 1, scale: 1, rotate: 0 }}
                    exit={{ opacity: 0, scale: 0.96, rotate: 2 }}
                    transition={{ duration: 0.65, ease: [0.22, 1, 0.36, 1] }}
                    className="w-full h-full object-cover"
                  />
                </AnimatePresence>

                {/* Floating Tag */}
                <div className="absolute top-4 left-4 px-3.5 py-1.5 rounded-full bg-[#FBF8F3]/90 backdrop-blur-md text-[11px] font-mono uppercase tracking-[0.14em] text-stone-900 shadow-xs">
                  {activeDish.tag || activeDish.category}
                </div>
              </div>
            </div>

            {/* Dish Story & Controls */}
            <div className="lg:col-span-6 flex flex-col justify-between space-y-6">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeDish.id}
                  initial={{ opacity: 0, y: 18 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -14 }}
                  transition={{ duration: 0.45 }}
                  className="space-y-4"
                >
                  <div className="flex items-center gap-3 text-xs font-mono text-stone-600">
                    <span className="inline-flex items-center gap-1 text-stone-900 font-semibold">
                      <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
                      {activeDish.rating}
                    </span>
                    <span>•</span>
                    <span>{activeDish.prepTime}</span>
                    <span>•</span>
                    <span>{activeDish.calories} kcal</span>
                  </div>

                  <h3 className="font-serif text-3xl sm:text-4xl lg:text-5xl text-[#1C1917] font-medium leading-tight">
                    {activeDish.name}
                  </h3>

                  <p className="font-mono text-xs uppercase tracking-[0.12em] text-stone-600">
                    {activeDish.subtitle}
                  </p>

                  <p className="text-stone-600 text-sm sm:text-base leading-relaxed">
                    {activeDish.description}
                  </p>

                  <div className="pt-2 flex flex-wrap items-center gap-3">
                    <motion.button
                      whileTap={{ scale: 0.95 }}
                      onClick={() => addToCart(activeDish)}
                      className="inline-flex items-center gap-2 px-6 py-3 rounded-full text-sm font-medium text-[#FBF8F3] shadow-md transition-opacity hover:opacity-92 cursor-pointer"
                      style={{ backgroundColor: activeDish.accentColor || '#C65D3B' }}
                    >
                      <Plus className="w-4 h-4" />
                      Add to Bag — ${activeDish.price.toFixed(2)}
                    </motion.button>

                    <button
                      onClick={() => setSelectedDish(activeDish)}
                      className="inline-flex items-center gap-2 px-5 py-3 rounded-full border border-stone-900/15 bg-white/75 text-stone-800 text-sm font-medium hover:bg-white transition-colors cursor-pointer"
                    >
                      <SlidersHorizontal className="w-4 h-4" />
                      Customize
                    </button>
                  </div>
                </motion.div>
              </AnimatePresence>

              {/* Interactive Dish Selector Tabs with Live Animated Progress Bar */}
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5 pt-4 border-t border-stone-900/10">
                {featured.map((item, idx) => {
                  const isCurrent = idx === activeIdx
                  return (
                    <button
                      key={item.id}
                      onClick={() => setActiveIdx(idx)}
                      className={`text-left p-2.5 rounded-xl transition-all cursor-pointer ${
                        isCurrent
                          ? 'bg-white/85 shadow-xs'
                          : 'bg-white/30 hover:bg-white/55 opacity-75'
                      }`}
                    >
                      <p className="font-mono text-[10px] text-stone-500">0{idx + 1}</p>
                      <p className="text-xs font-semibold text-stone-900 truncate mt-0.5">
                        {item.name.split(' ')[0]}
                      </p>
                      <div className="h-[2.5px] w-full bg-stone-900/10 rounded-full mt-2 overflow-hidden">
                        {isCurrent && (
                          <motion.div
                            key={`${activeIdx}-${paused}`}
                            initial={{ width: '0%' }}
                            animate={{ width: paused ? '45%' : '100%' }}
                            transition={{
                              duration: paused ? 0.3 : AUTO_CYCLE_MS / 1000,
                              ease: 'linear',
                            }}
                            className="h-full rounded-full"
                            style={{ backgroundColor: activeDish.accentColor || '#C65D3B' }}
                          />
                        )}
                      </div>
                    </button>
                  )
                })}
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
