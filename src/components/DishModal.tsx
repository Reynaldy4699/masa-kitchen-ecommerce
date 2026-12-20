import { AnimatePresence, motion } from 'framer-motion'
import { Check, Clock, Flame, Minus, Plus, Star, X } from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../context/StoreContext'
import type { Dish, DishAddon } from '../types'

function DishModalBody({
  dish,
  onClose,
}: {
  dish: Dish
  onClose: () => void
}) {
  const { addToCart } = useStore()
  const [quantity, setQuantity] = useState(1)
  const [selectedAddons, setSelectedAddons] = useState<DishAddon[]>([])
  const [notes, setNotes] = useState('')

  const toggleAddon = (addon: DishAddon) => {
    setSelectedAddons((prev) =>
      prev.some((a) => a.id === addon.id)
        ? prev.filter((a) => a.id !== addon.id)
        : [...prev, addon]
    )
  }

  const unitTotal = dish.price + selectedAddons.reduce((s, a) => s + a.price, 0)

  const handleConfirm = () => {
    addToCart(dish, quantity, selectedAddons, notes)
    onClose()
  }

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.94, y: 20 }}
      animate={{ opacity: 1, scale: 1, y: 0 }}
      exit={{ opacity: 0, scale: 0.94, y: 20 }}
      transition={{ duration: 0.28, ease: [0.22, 1, 0.36, 1] }}
      className="relative w-full max-w-2xl max-h-[90vh] overflow-y-auto rounded-[2rem] bg-[#FBF8F3] text-[#1C1917] shadow-2xl border border-stone-900/10"
    >
      <button
        onClick={onClose}
        aria-label="Close dish details"
        className="absolute top-4 right-4 z-10 w-10 h-10 rounded-full bg-[#FBF8F3]/90 backdrop-blur-md flex items-center justify-center text-stone-800 hover:bg-white shadow-sm cursor-pointer"
      >
        <X className="w-4 h-4" />
      </button>

      <div className="aspect-[16/9] w-full overflow-hidden bg-stone-200 relative">
        <img src={dish.image} alt={dish.name} className="w-full h-full object-cover" />
        <div className="absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#FBF8F3] to-transparent" />
      </div>

      <div className="px-6 sm:px-8 pb-7 -mt-4 relative space-y-6">
        <div>
          <div className="flex items-center gap-3 font-mono text-xs text-stone-500 mb-2">
            <span className="inline-flex items-center gap-1 text-stone-900 font-semibold">
              <Star className="w-3.5 h-3.5 text-amber-500 fill-amber-500" />
              {dish.rating} ({dish.reviewsCount})
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Clock className="w-3.5 h-3.5" />
              {dish.prepTime}
            </span>
            <span>•</span>
            <span className="inline-flex items-center gap-1">
              <Flame className="w-3.5 h-3.5" />
              {dish.calories} kcal
            </span>
          </div>

          <div className="flex items-baseline justify-between gap-4">
            <h3 className="font-serif text-3xl sm:text-4xl font-medium">{dish.name}</h3>
            <span className="font-mono text-lg font-semibold">
              ${dish.price.toFixed(2)}
            </span>
          </div>

          <p className="text-sm text-stone-600 mt-2 leading-relaxed">{dish.description}</p>
        </div>

        {/* Addons */}
        {dish.addons.length > 0 && (
          <div className="space-y-2.5">
            <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500">
              Optional Kitchen Extras
            </p>
            <div className="grid sm:grid-cols-2 gap-2.5">
              {dish.addons.map((addon) => {
                const active = selectedAddons.some((a) => a.id === addon.id)
                return (
                  <button
                    key={addon.id}
                    type="button"
                    onClick={() => toggleAddon(addon)}
                    className={`flex items-center justify-between px-4 py-3 rounded-2xl border text-left transition-all cursor-pointer ${
                      active
                        ? 'border-[#1C1917] bg-[#1C1917] text-[#FBF8F3]'
                        : 'border-stone-900/10 bg-white hover:border-stone-900/30 text-stone-800'
                    }`}
                  >
                    <span className="flex items-center gap-2.5 text-xs font-medium">
                      <span
                        className={`w-4 h-4 rounded-full flex items-center justify-center border ${
                          active
                            ? 'border-white bg-white text-[#1C1917]'
                            : 'border-stone-300'
                        }`}
                      >
                        {active && <Check className="w-2.5 h-2.5 stroke-[3]" />}
                      </span>
                      {addon.name}
                    </span>
                    <span className="font-mono text-xs opacity-80">
                      +${addon.price.toFixed(2)}
                    </span>
                  </button>
                )
              })}
            </div>
          </div>
        )}

        {/* Special Notes */}
        <div className="space-y-2">
          <label className="font-mono text-[11px] uppercase tracking-[0.16em] text-stone-500 block">
            Chef Notes (Optional)
          </label>
          <input
            type="text"
            value={notes}
            onChange={(e) => setNotes(e.target.value)}
            placeholder="e.g., extra crisp crust, sauce on the side..."
            className="w-full px-4 py-2.5 rounded-xl bg-white border border-stone-900/12 text-sm focus:outline-none focus:border-stone-900/40"
          />
        </div>

        {/* Action Bar */}
        <div className="pt-4 border-t border-stone-900/10 flex flex-wrap items-center justify-between gap-4">
          <div className="inline-flex items-center gap-3 rounded-full border border-stone-900/12 bg-white px-2 py-1">
            <button
              onClick={() => setQuantity((q) => Math.max(1, q - 1))}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-100 cursor-pointer"
            >
              <Minus className="w-3.5 h-3.5" />
            </button>
            <span className="font-mono text-sm font-semibold w-5 text-center">
              {quantity}
            </span>
            <button
              onClick={() => setQuantity((q) => q + 1)}
              className="w-8 h-8 rounded-full flex items-center justify-center hover:bg-stone-100 cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
            </button>
          </div>

          <motion.button
            whileTap={{ scale: 0.97 }}
            onClick={handleConfirm}
            className="flex-1 sm:flex-none px-7 py-3.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-sm font-medium hover:bg-[#C65D3B] transition-colors cursor-pointer"
          >
            Add to Bag — ${(unitTotal * quantity).toFixed(2)}
          </motion.button>
        </div>
      </div>
    </motion.div>
  )
}

export function DishModal() {
  const { selectedDish, setSelectedDish } = useStore()

  return (
    <AnimatePresence>
      {selectedDish && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 sm:p-6">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedDish(null)}
            className="absolute inset-0 bg-[#12100E]/65 backdrop-blur-sm"
          />
          <DishModalBody
            key={selectedDish.id}
            dish={selectedDish}
            onClose={() => setSelectedDish(null)}
          />
        </div>
      )}
    </AnimatePresence>
  )
}
