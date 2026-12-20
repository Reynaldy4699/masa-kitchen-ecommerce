import { motion, useScroll, useSpring } from 'framer-motion'
import { SECTION_THEMES } from '../data/themes'
import { useStore } from '../context/StoreContext'
import type { SectionId } from '../types'

export function AmbientCanvas() {
  const { currentTheme, activeSection } = useStore()
  const { scrollYProgress } = useScroll()
  const scaleX = useSpring(scrollYProgress, {
    stiffness: 160,
    damping: 28,
    restDelta: 0.001,
  })

  const scrollToSection = (id: SectionId) => {
    const el = document.getElementById(id)
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    }
  }

  return (
    <>
      {/* Top animated scroll progress hairline */}
      <motion.div
        style={{ scaleX, backgroundColor: currentTheme.accent }}
        className="fixed top-0 left-0 right-0 h-[2.5px] origin-left z-50 pointer-events-none transition-colors duration-700"
      />

      {/* Global smoothly morphing atmospheric background layer */}
      <div
        className="fixed inset-0 -z-20 transition-colors duration-1000 ease-out pointer-events-none"
        style={{ backgroundColor: currentTheme.bg }}
        aria-hidden="true"
      >
        {/* Continuously drifting ambient orb 1 */}
        <div
          className="animate-orb-1 absolute -top-24 -left-24 w-[42rem] h-[42rem] rounded-full blur-[110px] transition-colors duration-1000"
          style={{ backgroundColor: currentTheme.orbOne }}
        />

        {/* Continuously drifting ambient orb 2 */}
        <div
          className="animate-orb-2 absolute bottom-[-10rem] right-[-8rem] w-[46rem] h-[46rem] rounded-full blur-[120px] transition-colors duration-1000"
          style={{ backgroundColor: currentTheme.orbTwo }}
        />

        {/* Subtle editorial grain overlay */}
        <div className="absolute inset-0 bg-noise opacity-70" />
      </div>

      {/* Right-edge minimalist Section Atmosphere Rail (desktop) */}
      <aside
        aria-label="Section atmosphere navigation"
        className="hidden xl:flex fixed right-6 top-1/2 -translate-y-1/2 z-30 flex-col items-end gap-3"
      >
        {SECTION_THEMES.map((theme) => {
          const isActive = theme.id === activeSection
          return (
            <button
              key={theme.id}
              onClick={() => scrollToSection(theme.id)}
              className="group flex items-center gap-2.5 focus:outline-none cursor-pointer"
              title={theme.label}
            >
              <span
                className={`font-mono text-[10px] tracking-[0.18em] uppercase transition-all duration-300 ${
                  isActive
                    ? currentTheme.isDark
                      ? 'opacity-100 text-[#FBF8F3] translate-x-0'
                      : 'opacity-100 text-[#1C1917] translate-x-0'
                    : currentTheme.isDark
                      ? 'opacity-0 group-hover:opacity-75 text-[#FBF8F3] translate-x-2 group-hover:translate-x-0'
                      : 'opacity-0 group-hover:opacity-75 text-[#1C1917] translate-x-2 group-hover:translate-x-0'
                }`}
              >
                {theme.label}
              </span>
              <span
                className={`block rounded-full transition-all duration-500 border ${
                  isActive
                    ? 'w-3 h-3 scale-110 shadow-sm'
                    : 'w-2 h-2 opacity-45 group-hover:opacity-90'
                }`}
                style={{
                  backgroundColor: isActive ? currentTheme.accent : 'transparent',
                  borderColor: currentTheme.isDark ? '#FBF8F3' : '#1C1917',
                }}
              />
            </button>
          )
        })}
      </aside>
    </>
  )
}
