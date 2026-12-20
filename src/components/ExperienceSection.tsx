import { motion } from 'framer-motion'
import { Bike, Flame, PackageCheck, UtensilsCrossed } from 'lucide-react'

const STEPS = [
  {
    step: '01',
    icon: UtensilsCrossed,
    title: 'Curate Your Box',
    detail: 'Customize patties, sourdough toppings, and drinks with instant live pricing.',
  },
  {
    step: '02',
    icon: Flame,
    title: 'Fired to Order',
    detail: 'Your ticket hits the wood-fired hearth and flat-top the moment you confirm.',
  },
  {
    step: '03',
    icon: PackageCheck,
    title: 'Vented Thermal Seal',
    detail: 'Breathable kraft engineering locks warmth in while keeping crusts shatter-crisp.',
  },
  {
    step: '04',
    icon: Bike,
    title: 'Direct Courier',
    detail: 'Point-to-point insulated dispatch averaging 18 minutes across the city.',
  },
]

export function ExperienceSection() {
  return (
    <section
      id="experience"
      data-section="experience"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle geometric concentric arcs unique to Experience section */}
      <div className="absolute -right-40 top-1/2 -translate-y-1/2 w-[38rem] h-[38rem] rounded-full border border-[#9A4B2E]/10 pointer-events-none -z-10" />
      <div className="absolute -right-24 top-1/2 -translate-y-1/2 w-[28rem] h-[28rem] rounded-full border border-[#9A4B2E]/15 pointer-events-none -z-10" />

      <div className="mx-auto max-w-6xl">
        <div className="text-center max-w-2xl mx-auto mb-16 space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#9A4B2E]">
            05 — The Delivery Ritual
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917] font-medium">
            From live fire to your{' '}
            <span className="italic font-normal text-[#9A4B2E]">table</span>
          </h2>
          <p className="text-stone-600 text-sm sm:text-base">
            Engineered so a delivered burger and Neapolitan pizza taste identical to dining
            at our counter.
          </p>
        </div>

        {/* Continuous animated connector track (desktop) */}
        <div className="relative">
          <div className="hidden lg:block absolute top-14 left-[12%] right-[12%] h-[2px] bg-stone-900/10 overflow-hidden rounded-full">
            <motion.div
              animate={{ x: ['-25%', '115%'] }}
              transition={{ duration: 4.2, repeat: Infinity, ease: 'easeInOut' }}
              className="w-1/3 h-full bg-gradient-to-r from-transparent via-[#C65D3B] to-transparent"
            />
          </div>

          <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {STEPS.map((item, idx) => {
              const Icon = item.icon
              return (
                <motion.div
                  key={item.step}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.25 }}
                  transition={{ duration: 0.55, delay: idx * 0.1 }}
                  className="relative rounded-3xl bg-white/75 backdrop-blur-md border border-stone-900/8 p-6 shadow-[0_12px_36px_rgba(28,25,23,0.05)] flex flex-col justify-between"
                >
                  <div>
                    <div className="flex items-center justify-between mb-6">
                      <motion.div
                        animate={{ scale: [1, 1.07, 1] }}
                        transition={{
                          duration: 3.4,
                          delay: idx * 0.7,
                          repeat: Infinity,
                          ease: 'easeInOut',
                        }}
                        className="w-12 h-12 rounded-2xl bg-[#1C1917] text-[#FBF8F3] flex items-center justify-center shadow-md"
                      >
                        <Icon className="w-5 h-5" />
                      </motion.div>
                      <span className="font-mono text-xs text-stone-400 tracking-widest">
                        {item.step}
                      </span>
                    </div>

                    <h3 className="font-serif text-2xl font-medium text-[#1C1917] mb-2">
                      {item.title}
                    </h3>
                    <p className="text-xs sm:text-sm text-stone-600 leading-relaxed">
                      {item.detail}
                    </p>
                  </div>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
