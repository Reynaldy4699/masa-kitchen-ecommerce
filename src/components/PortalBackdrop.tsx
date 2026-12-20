import { motion } from 'framer-motion'

export interface PortalAtmosphere {
  bg: string
  orbA: string
  orbB: string
  orbC: string
  waveStroke: string
  accent: string
}

const FLOATING_SPECKS = [
  { x: '8%', y: '18%', size: 8, duration: 9, delay: 0 },
  { x: '22%', y: '72%', size: 6, duration: 11, delay: 1.2 },
  { x: '48%', y: '24%', size: 10, duration: 13, delay: 0.6 },
  { x: '74%', y: '66%', size: 7, duration: 10, delay: 1.8 },
  { x: '89%', y: '28%', size: 9, duration: 12, delay: 0.4 },
  { x: '62%', y: '84%', size: 6, duration: 9.5, delay: 2.1 },
]

export function PortalBackdrop({ atmosphere }: { atmosphere: PortalAtmosphere }) {
  return (
    <div
      className="fixed inset-0 -z-10 overflow-hidden pointer-events-none transition-colors duration-1000 ease-out"
      style={{ backgroundColor: atmosphere.bg }}
      aria-hidden="true"
    >
      {/* Subtle architectural dot pattern */}
      <div
        className="absolute inset-0 opacity-[0.35]"
        style={{
          backgroundImage:
            'radial-gradient(rgba(28, 25, 23, 0.12) 1px, transparent 1px)',
          backgroundSize: '34px 34px',
        }}
      />

      {/* Continuously drifting gradient aurora orbs */}
      <motion.div
        animate={{
          x: [0, 75, -35, 0],
          y: [0, -45, 55, 0],
          scale: [1, 1.14, 0.94, 1],
        }}
        transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute -top-28 -left-24 w-[38rem] h-[38rem] rounded-full blur-[95px] transition-colors duration-1000"
        style={{ backgroundColor: atmosphere.orbA }}
      />

      <motion.div
        animate={{
          x: [0, -65, 45, 0],
          y: [0, 50, -35, 0],
          scale: [1, 0.92, 1.12, 1],
        }}
        transition={{ duration: 24, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute bottom-[-10rem] right-[-8rem] w-[42rem] h-[42rem] rounded-full blur-[105px] transition-colors duration-1000"
        style={{ backgroundColor: atmosphere.orbB }}
      />

      <motion.div
        animate={{
          x: [0, 40, -50, 0],
          y: [0, 35, -30, 0],
          scale: [0.95, 1.08, 0.95],
        }}
        transition={{ duration: 17, repeat: Infinity, ease: 'easeInOut' }}
        className="absolute top-[38%] left-[42%] w-[28rem] h-[28rem] rounded-full blur-[100px] transition-colors duration-1000"
        style={{ backgroundColor: atmosphere.orbC }}
      />

      {/* Continuously flowing minimalist SVG wave ribbons */}
      <svg
        className="absolute inset-0 w-full h-full opacity-[0.32]"
        xmlns="http://www.w3.org/2000/svg"
        preserveAspectRatio="none"
        viewBox="0 0 1440 900"
      >
        <motion.path
          d="M0,210 C320,330 680,100 1040,240 C1230,310 1360,230 1440,200"
          fill="none"
          stroke={atmosphere.waveStroke}
          strokeWidth="1.4"
          animate={{
            d: [
              'M0,210 C320,330 680,100 1040,240 C1230,310 1360,230 1440,200',
              'M0,260 C340,140 700,340 1060,180 C1250,120 1370,270 1440,250',
              'M0,210 C320,330 680,100 1040,240 C1230,310 1360,230 1440,200',
            ],
          }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut' }}
        />
        <motion.path
          d="M0,650 C380,530 780,740 1160,600 C1300,550 1390,620 1440,640"
          fill="none"
          stroke={atmosphere.waveStroke}
          strokeWidth="1.2"
          animate={{
            d: [
              'M0,650 C380,530 780,740 1160,600 C1300,550 1390,620 1440,640',
              'M0,590 C380,710 780,510 1160,660 C1300,700 1390,590 1440,570',
              'M0,650 C380,530 780,740 1160,600 C1300,550 1390,620 1440,640',
            ],
          }}
          transition={{ duration: 18, repeat: Infinity, ease: 'easeInOut' }}
        />
      </svg>

      {/* Slowly orbiting minimalist geometric ring */}
      <motion.div
        animate={{ rotate: 360 }}
        transition={{ duration: 55, repeat: Infinity, ease: 'linear' }}
        className="absolute -right-24 top-24 w-[24rem] h-[24rem] rounded-full border border-dashed opacity-20"
        style={{ borderColor: atmosphere.accent }}
      />

      {/* Softly levitating ambient geometric dots */}
      {FLOATING_SPECKS.map((dot, idx) => (
        <motion.span
          key={idx}
          animate={{
            y: [0, -24, 12, 0],
            x: [0, 12, -10, 0],
            opacity: [0.22, 0.55, 0.22],
          }}
          transition={{
            duration: dot.duration,
            delay: dot.delay,
            repeat: Infinity,
            ease: 'easeInOut',
          }}
          style={{
            left: dot.x,
            top: dot.y,
            width: dot.size,
            height: dot.size,
            backgroundColor: atmosphere.accent,
          }}
          className="absolute rounded-full blur-[0.5px]"
        />
      ))}

      {/* Subtle editorial paper grain */}
      <div className="absolute inset-0 bg-noise opacity-55" />
    </div>
  )
}
