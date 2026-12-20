import { AnimatePresence, motion } from 'framer-motion'
import { Clock, Heart, Plus, Search, SlidersHorizontal, Star } from 'lucide-react'
import { useMemo, useState } from 'react'
import { CATEGORIES } from '../data/menu'
import { useStore } from '../context/StoreContext'
import type { DishCategory } from '../types'

type SortOption = 'featured' | 'price-asc' | 'price-desc' | 'rating'

export function MenuSection() {
  const { dishes, favorites, toggleFavorite, addToCart, setSelectedDish } = useStore()
  const [activeCategory, setActiveCategory] = useState<DishCategory>('All')
  const [searchQuery, setSearchQuery] = useState('')
  const [sortBy, setSortBy] = useState<SortOption>('featured')
  const [onlyFavorites, setOnlyFavorites] = useState(false)

  const filteredDishes = useMemo(() => {
    const q = searchQuery.trim().toLowerCase()
    const list = dishes.filter((dish) => {
      if (activeCategory !== 'All' && dish.category !== activeCategory) return false
      if (onlyFavorites && !favorites.includes(dish.id)) return false
      if (!q) return true
      return (
        dish.name.toLowerCase().includes(q) ||
        dish.subtitle.toLowerCase().includes(q) ||
        dish.category.toLowerCase().includes(q)
      )
    })

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.price - b.price
      if (sortBy === 'price-desc') return b.price - a.price
      if (sortBy === 'rating') return b.rating - a.rating
      return Number(Boolean(b.featured)) - Number(Boolean(a.featured))
    })
  }, [dishes, activeCategory, searchQuery, sortBy, onlyFavorites, favorites])

  return (
    <section
      id="menu"
      data-section="menu"
      className="relative py-24 sm:py-32 px-4 sm:px-6 overflow-hidden"
    >
      {/* Subtle minimalist dot pattern unique to Menu section */}
      <div
        className="absolute inset-0 -z-10 opacity-[0.28] pointer-events-none"
        style={{
          backgroundImage: 'radial-gradient(rgba(28, 25, 23, 0.14) 1px, transparent 1px)',
          backgroundSize: '28px 28px',
        }}
      />

      <div className="mx-auto max-w-6xl">
        {/* Header */}
        <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-10">
          <div>
            <p className="font-mono text-xs uppercase tracking-[0.22em] text-[#B45309] mb-3">
              03 — Full Kitchen Menu
            </p>
            <h2 className="font-serif text-4xl sm:text-5xl text-[#1C1917] font-medium">
              Curated <span className="italic font-normal">Provisions</span>
            </h2>
          </div>

          {/* Search & Sort Controls */}
          <div className="flex flex-wrap items-center gap-2.5">
            <div className="relative flex-1 sm:flex-none sm:w-64">
              <Search className="w-4 h-4 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
              <input
                type="text"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Search burgers, pizza..."
                className="w-full pl-10 pr-4 py-2.5 rounded-full bg-white/85 backdrop-blur-sm border border-stone-900/10 text-sm text-stone-900 placeholder:text-stone-400 focus:outline-none focus:border-stone-900/35 transition-colors"
              />
            </div>

            <button
              onClick={() => setOnlyFavorites((v) => !v)}
              className={`inline-flex items-center gap-1.5 px-4 py-2.5 rounded-full text-xs font-medium border transition-all cursor-pointer ${
                onlyFavorites
                  ? 'bg-[#C65D3B] border-[#C65D3B] text-white shadow-sm'
                  : 'bg-white/80 border-stone-900/10 text-stone-700 hover:bg-white'
              }`}
            >
              <Heart className={`w-3.5 h-3.5 ${onlyFavorites ? 'fill-white' : ''}`} />
              Saved ({favorites.length})
            </button>

            <div className="relative inline-flex items-center">
              <SlidersHorizontal className="w-3.5 h-3.5 text-stone-500 absolute left-3.5 pointer-events-none" />
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as SortOption)}
                aria-label="Sort menu"
                className="appearance-none pl-9 pr-8 py-2.5 rounded-full bg-white/85 border border-stone-900/10 text-xs font-medium text-stone-800 focus:outline-none focus:border-stone-900/35 cursor-pointer"
              >
                <option value="featured">Featured</option>
                <option value="rating">Top Rated</option>
                <option value="price-asc">Price: Low to High</option>
                <option value="price-desc">Price: High to Low</option>
              </select>
            </div>
          </div>
        </div>

        {/* Category Filter Tabs with Framer Motion Shared Layout Indicator */}
        <div className="flex items-center gap-2 overflow-x-auto pb-3 mb-10 no-scrollbar">
          {CATEGORIES.map((category) => {
            const isActive = activeCategory === category
            return (
              <button
                key={category}
                onClick={() => setActiveCategory(category)}
                className={`relative shrink-0 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  isActive ? 'text-[#FBF8F3]' : 'text-stone-700 hover:text-stone-950'
                }`}
              >
                {isActive && (
                  <motion.span
                    layoutId="activeMenuCategory"
                    transition={{ type: 'spring', stiffness: 360, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1917] shadow-sm -z-10"
                  />
                )}
                {!isActive && (
                  <span className="absolute inset-0 rounded-full bg-white/60 border border-stone-900/8 -z-20" />
                )}
                {category}
              </button>
            )
          })}
        </div>

        {/* Menu Grid */}
        {filteredDishes.length === 0 ? (
          <div className="rounded-3xl border border-stone-900/10 bg-white/70 p-14 text-center space-y-3">
            <p className="font-serif text-2xl text-stone-800">No dishes match your filter</p>
            <p className="text-sm text-stone-500">
              Try clearing your search or switching back to all kitchen categories.
            </p>
            <button
              onClick={() => {
                setActiveCategory('All')
                setSearchQuery('')
                setOnlyFavorites(false)
              }}
              className="mt-2 px-5 py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium cursor-pointer"
            >
              Reset Filters
            </button>
          </div>
        ) : (
          <motion.div layout className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-7">
            <AnimatePresence mode="popLayout">
              {filteredDishes.map((dish) => {
                const isFav = favorites.includes(dish.id)
                return (
                  <motion.article
                    layout
                    key={dish.id}
                    initial={{ opacity: 0, y: 20, scale: 0.97 }}
                    animate={{ opacity: 1, y: 0, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.94 }}
                    transition={{ duration: 0.38 }}
                    className="group rounded-[1.85rem] bg-white/85 backdrop-blur-md border border-stone-900/8 overflow-hidden shadow-[0_10px_30px_rgba(28,25,23,0.05)] hover:shadow-[0_22px_50px_rgba(28,25,23,0.11)] transition-shadow duration-500 flex flex-col"
                  >
                    {/* Dish Image */}
                    <div
                      onClick={() => setSelectedDish(dish)}
                      className="relative aspect-[4/3] overflow-hidden bg-stone-100 cursor-pointer"
                    >
                      <img
                        src={dish.image}
                        alt={dish.name}
                        loading="lazy"
                        className="w-full h-full object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                      />

                      {/* Tag */}
                      {dish.tag && (
                        <span className="absolute top-3.5 left-3.5 px-3 py-1 rounded-full bg-[#FBF8F3]/90 backdrop-blur-md font-mono text-[10px] uppercase tracking-[0.14em] text-stone-900">
                          {dish.tag}
                        </span>
                      )}

                      {/* Wishlist Heart */}
                      <motion.button
                        whileTap={{ scale: 0.85 }}
                        onClick={(e) => {
                          e.stopPropagation()
                          toggleFavorite(dish.id)
                        }}
                        aria-label={`Favorite ${dish.name}`}
                        className="absolute top-3.5 right-3.5 w-9 h-9 rounded-full bg-[#FBF8F3]/90 backdrop-blur-md flex items-center justify-center text-stone-800 shadow-xs hover:bg-white transition-colors cursor-pointer"
                      >
                        <Heart
                          className={`w-4 h-4 transition-colors ${
                            isFav ? 'fill-[#C65D3B] text-[#C65D3B]' : 'text-stone-700'
                          }`}
                        />
                      </motion.button>

                      {/* Prep & Rating overlay pill */}
                      <div className="absolute bottom-3 left-3.5 flex items-center gap-2 px-2.5 py-1 rounded-full bg-[#1C1917]/75 backdrop-blur-md text-[11px] text-[#FBF8F3] font-mono">
                        <span className="inline-flex items-center gap-1">
                          <Star className="w-3 h-3 text-amber-400 fill-amber-400" />
                          {dish.rating}
                        </span>
                        <span className="opacity-40">|</span>
                        <span className="inline-flex items-center gap-1">
                          <Clock className="w-3 h-3 opacity-80" />
                          {dish.prepTime}
                        </span>
                      </div>
                    </div>

                    {/* Dish Info */}
                    <div className="p-5 sm:p-6 flex-1 flex flex-col justify-between space-y-4">
                      <div
                        onClick={() => setSelectedDish(dish)}
                        className="cursor-pointer space-y-1.5"
                      >
                        <div className="flex items-start justify-between gap-3">
                          <h3 className="font-serif text-2xl font-medium text-[#1C1917] leading-snug group-hover:text-[#C65D3B] transition-colors">
                            {dish.name}
                          </h3>
                          <span className="font-mono text-base font-semibold text-[#1C1917] shrink-0 pt-1">
                            ${dish.price.toFixed(2)}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 line-clamp-2 leading-relaxed">
                          {dish.subtitle}
                        </p>
                      </div>

                      <div className="pt-3 border-t border-stone-900/8 flex items-center justify-between gap-2">
                        <button
                          onClick={() => setSelectedDish(dish)}
                          className="text-xs font-medium text-stone-500 hover:text-stone-900 transition-colors cursor-pointer"
                        >
                          Customize extras
                        </button>
                        <motion.button
                          whileTap={{ scale: 0.92 }}
                          onClick={() => addToCart(dish)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium hover:bg-[#C65D3B] transition-colors cursor-pointer"
                        >
                          <Plus className="w-3.5 h-3.5" />
                          Add
                        </motion.button>
                      </div>
                    </div>
                  </motion.article>
                )
              })}
            </AnimatePresence>
          </motion.div>
        )}
      </div>
    </section>
  )
}
