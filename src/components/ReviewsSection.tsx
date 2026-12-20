import { Star } from 'lucide-react'
import { REVIEWS_ROW_1, REVIEWS_ROW_2, type ReviewItem } from '../data/menu'

function ReviewCard({ review }: { review: ReviewItem }) {
  return (
    <article className="w-[330px] sm:w-[370px] shrink-0 rounded-3xl bg-white/82 backdrop-blur-md border border-slate-900/8 p-6 shadow-[0_10px_30px_rgba(15,23,42,0.05)] mx-2.5 flex flex-col justify-between">
      <div>
        <div className="flex items-center justify-between mb-3">
          <div className="flex items-center gap-0.5 text-amber-500">
            {Array.from({ length: review.rating }).map((_, i) => (
              <Star key={i} className="w-3.5 h-3.5 fill-amber-500" />
            ))}
          </div>
          <span className="font-mono text-[10px] uppercase tracking-[0.14em] px-2.5 py-0.5 rounded-full bg-slate-900/[0.05] text-slate-600">
            {review.dish}
          </span>
        </div>
        <p className="text-sm text-slate-700 leading-relaxed">&ldquo;{review.text}&rdquo;</p>
      </div>

      <div className="mt-5 pt-4 border-t border-slate-900/8 flex items-center justify-between">
        <div>
          <p className="text-xs font-semibold text-slate-900">{review.author}</p>
          <p className="text-[11px] text-slate-500">{review.role}</p>
        </div>
        <span className="w-7 h-7 rounded-full bg-slate-900 text-white font-mono text-[10px] flex items-center justify-center">
          {review.author
            .split(' ')
            .map((p) => p[0])
            .join('')}
        </span>
      </div>
    </article>
  )
}

export function ReviewsSection() {
  const row1 = [...REVIEWS_ROW_1, ...REVIEWS_ROW_1, ...REVIEWS_ROW_1]
  const row2 = [...REVIEWS_ROW_2, ...REVIEWS_ROW_2, ...REVIEWS_ROW_2]

  return (
    <section
      id="reviews"
      data-section="reviews"
      className="relative py-24 sm:py-32 overflow-hidden"
    >
      <div className="mx-auto max-w-6xl px-4 sm:px-6 mb-14 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
        <div>
          <p className="font-mono text-xs uppercase tracking-[0.22em] text-slate-600 mb-3">
            06 — Community Table
          </p>
          <h2 className="font-serif text-4xl sm:text-5xl text-slate-900 font-medium">
            Loved by <span className="italic font-normal">detail-obsessed</span> diners
          </h2>
        </div>
        <p className="font-mono text-xs text-slate-500">
          4.92 average across 2,400+ verified orders
        </p>
      </div>

      {/* Continuous dual-row opposite-direction streams (pause cleanly on hover) */}
      <div className="space-y-5 marquee-pause-hover relative">
        {/* Soft horizontal fade masks */}
        <div className="pointer-events-none absolute inset-y-0 left-0 w-16 sm:w-28 bg-gradient-to-r from-[#EAECEF] to-transparent z-10" />
        <div className="pointer-events-none absolute inset-y-0 right-0 w-16 sm:w-28 bg-gradient-to-l from-[#EAECEF] to-transparent z-10" />

        <div className="animate-marquee-left-slow">
          {row1.map((review, i) => (
            <ReviewCard key={`r1-${review.id}-${i}`} review={review} />
          ))}
        </div>

        <div className="animate-marquee-right-slow">
          {row2.map((review, i) => (
            <ReviewCard key={`r2-${review.id}-${i}`} review={review} />
          ))}
        </div>
      </div>
    </section>
  )
}
