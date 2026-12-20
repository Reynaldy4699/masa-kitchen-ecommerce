import { motion } from 'framer-motion'
import { Flame, Leaf, ShieldCheck, Timer } from 'lucide-react'
import { CHEF_STORY_IMAGE, KITCHEN_CRAFT_IMAGE } from '../data/menu'

const EMBER_PARTICLES = [
  { left: '12%', delay: 0, duration: 7.5, size: 5 },
  { left: '28%', delay: 1.4, duration: 9.2, size: 4 },
  { left: '46%', delay: 0.7, duration: 8.1, size: 6 },
  { left: '64%', delay: 2.2, duration: 10.4, size: 4 },
  { left: '79%', delay: 1.1, duration: 7.8, size: 5 },
  { left: '91%', delay: 2.8, duration: 8.9, size: 3 },
]

const PILLARS = [
  {
    icon: Timer,
    title: '72-Hour Cold Ferment',
    desc: 'Every sourdough ball rests for three days for an airy, blistered crust that stays remarkably light.',
  },
  {
    icon: Flame,
    title: '450°C Oak Wood Fire',
    desc: 'Baked for ninety seconds on volcanic stone so moisture stays locked inside and edges caramelize.',
  },
  {
    icon: Leaf,
    title: 'Single-Origin Pantry',
    desc: 'San Marzano DOP tomatoes, A4 Wagyu beef, Uji matcha, and daily-delivered organic herbs.',
  },
  {
    icon: ShieldCheck,
    title: 'Zero Shortcuts',
    desc: 'Every aioli, hot honey infusion, and pasta sheet is made from scratch in-house each morning.',
  },
]

export function CraftSection() {
  return (
    <section
      id="craft"
      data-section="craft"
      className="relative py-28 sm:py-36 px-4 sm:px-6 text-[#FBF8F3] overflow-hidden"
    >
      {/* Distinctive Dark Terracotta Radial Glow + Continuous Rising Embers */}
      <div className="absolute inset-0 -z-10 pointer-events-none">
        <div className="absolute inset-0 bg-gradient-to-b from-[#1E1613]/40 via-[#251A16]/75 to-[#1E1613]/50" />
        <motion.div
          animate={{ opacity: [0.3, 0.58, 0.3], scale: [1, 1.08, 1] }}
          transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 w-[52rem] h-[32rem] rounded-full bg-[#C65D3B]/20 blur-[130px]"
        />
        {EMBER_PARTICLES.map((p, i) => (
          <motion.span
            key={i}
            initial={{ y: 120, opacity: 0 }}
            animate={{ y: -420, opacity: [0, 0.75, 0] }}
            transition={{
              duration: p.duration,
              delay: p.delay,
              repeat: Infinity,
              ease: 'easeOut',
            }}
            style={{ left: p.left, width: p.size, height: p.size }}
            className="absolute bottom-8 rounded-full bg-[#F29E74] blur-[1px]"
          />
        ))}
      </div>

      <div className="mx-auto max-w-6xl grid lg:grid-cols-12 gap-12 lg:gap-14 items-center">
        {/* Left Layered Editorial Imagery */}
        <div className="lg:col-span-6 relative">
          <motion.div
            initial={{ opacity: 0, y: 28 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.8 }}
            className="relative rounded-[2.25rem] overflow-hidden border border-white/10 shadow-2xl aspect-[4/4.6]"
          >
            <img
              src={KITCHEN_CRAFT_IMAGE}
              alt="Wood-fired sourdough pizza craft"
              className="w-full h-full object-cover animate-ken-burns"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-[#1E1613]/80 via-transparent to-transparent" />

            {/* Continuously pulsing live hearth temperature widget */}
            <motion.div
              animate={{ y: [0, -6, 0] }}
              transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
              className="absolute top-5 left-5 rounded-2xl bg-[#16110F]/82 backdrop-blur-md border border-white/12 px-4 py-3 flex items-center gap-3"
            >
              <span className="relative flex h-2.5 w-2.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-[#E07A5F] opacity-75" />
                <span className="relative inline-flex rounded-full h-2.5 w-2.5 bg-[#E07A5F]" />
              </span>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-400">
                  Hearth Live
                </p>
                <p className="font-mono text-sm font-semibold text-[#FBF8F3]">
                  452°C • Oak Ember
                </p>
              </div>
            </motion.div>
          </motion.div>

          {/* Secondary floating chef photo */}
          <motion.div
            animate={{ y: [0, -10, 0] }}
            transition={{ duration: 6.5, repeat: Infinity, ease: 'easeInOut' }}
            className="hidden sm:block absolute -bottom-8 -right-6 w-52 h-56 rounded-3xl overflow-hidden border-2 border-[#1E1613] shadow-2xl"
          >
            <img
              src={CHEF_STORY_IMAGE}
              alt="Chef plating artisanal dishes"
              className="w-full h-full object-cover"
            />
          </motion.div>
        </div>

        {/* Right Philosophy & Pillars */}
        <div className="lg:col-span-6 space-y-8">
          <motion.div
            initial={{ opacity: 0, y: 22 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.3 }}
            transition={{ duration: 0.7 }}
            className="space-y-4"
          >
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#E07A5F]">
              04 — Kitchen Philosophy
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl lg:text-[3.4rem] leading-[1.03] font-medium">
              Slow fermentation,
              <span className="block italic font-normal text-[#E7B59B]">
                honest ingredients.
              </span>
            </h2>
            <p className="text-stone-300/85 text-base leading-relaxed">
              We stripped away the clutter of fast delivery food to focus on tactile craft:
              live oak fire, patient dough maturation, and precision thermal packaging that
              preserves every crisp edge from our counter to your dining table.
            </p>
          </motion.div>

          <div className="grid sm:grid-cols-2 gap-4">
            {PILLARS.map((pillar, idx) => {
              const Icon = pillar.icon
              return (
                <motion.div
                  key={pillar.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.2 }}
                  transition={{ duration: 0.55, delay: idx * 0.08 }}
                  className="rounded-2xl border border-white/10 bg-white/[0.04] backdrop-blur-sm p-5 space-y-2.5"
                >
                  <div className="w-9 h-9 rounded-full bg-[#E07A5F]/15 text-[#E07A5F] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </div>
                  <h3 className="font-serif text-xl font-medium text-[#FBF8F3]">
                    {pillar.title}
                  </h3>
                  <p className="text-xs sm:text-[13px] leading-relaxed text-stone-300/80">
                    {pillar.desc}
                  </p>
                </motion.div>
              )
            })}
          </div>
        </div>
      </div>
    </section>
  )
}
