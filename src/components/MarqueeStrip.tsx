const TICKER_ITEMS = [
  'TRUFFLE WAGYU SMASH',
  '72H SOURDOUGH MARGHERITA',
  'DIAVOLA & WILDFLOWER HOT HONEY',
  'HAND-ROLLED BLACK TRUFFLE PASTA',
  'CEREMONIAL UJI MATCHA YUZU',
  'SINGLE-ORIGIN ESPRESSO TIRAMISU',
]

export function MarqueeStrip() {
  const repeated = [...TICKER_ITEMS, ...TICKER_ITEMS]

  return (
    <div className="relative py-5 bg-[#171412] text-[#FBF8F3] overflow-hidden border-y border-white/10 select-none">
      {/* Subtle animated ambient ember glow */}
      <div className="absolute inset-0 bg-gradient-to-r from-[#C65D3B]/15 via-transparent to-[#C65D3B]/15 pointer-events-none" />

      <div className="animate-marquee-left items-center">
        {repeated.map((label, idx) => (
          <div key={idx} className="flex items-center shrink-0">
            <span className="font-serif italic text-xl sm:text-2xl tracking-wide px-6 text-[#FBF8F3]/92">
              {label}
            </span>
            <span className="text-[#E07A5F] text-sm">✦</span>
          </div>
        ))}
      </div>
    </div>
  )
}
