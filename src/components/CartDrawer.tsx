import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  MapPin,
  Minus,
  Plus,
  ShoppingBag,
  Tag,
  Trash2,
  X,
} from 'lucide-react'
import { useState, type FormEvent } from 'react'
import { useStore } from '../context/StoreContext'
import type { OrderRecord } from '../types'

const FREE_DELIVERY_THRESHOLD = 35

export function CartDrawer() {
  const {
    cart,
    cartSubtotal,
    isCartOpen,
    setCartOpen,
    updateCartQty,
    removeFromCart,
    placeOrder,
    pushToast,
  } = useStore()

  const [promoInput, setPromoInput] = useState('')
  const [appliedPromo, setAppliedPromo] = useState<string | null>(null)
  const [address, setAddress] = useState('Jl. Senopati No. 48, South Jakarta')
  const [checkingOut, setCheckingOut] = useState(false)
  const [confirmedOrder, setConfirmedOrder] = useState<OrderRecord | null>(null)

  const discount = appliedPromo === 'MASA20' ? cartSubtotal * 0.2 : 0
  const deliveryFee = cartSubtotal === 0 || cartSubtotal >= FREE_DELIVERY_THRESHOLD ? 0 : 3.5
  const total = Math.max(0, cartSubtotal - discount + deliveryFee)
  const freeDeliveryProgress = Math.min(100, (cartSubtotal / FREE_DELIVERY_THRESHOLD) * 100)

  const applyPromo = (e: FormEvent) => {
    e.preventDefault()
    const code = promoInput.trim().toUpperCase()
    if (code === 'MASA20') {
      setAppliedPromo('MASA20')
      pushToast('Promo MASA20 applied', '20% discount added to your bag.')
    } else {
      pushToast('Invalid promo code', 'Try MASA20 for 20% off.', 'error')
    }
  }

  const handlePlaceOrder = async (e: FormEvent) => {
    e.preventDefault()
    if (cart.length === 0) return
    setCheckingOut(true)
    try {
      const order = await placeOrder(address, discount)
      setConfirmedOrder(order)
      setAppliedPromo(null)
      setPromoInput('')
    } finally {
      setCheckingOut(false)
    }
  }

  const closeDrawer = () => {
    setCartOpen(false)
    window.setTimeout(() => setConfirmedOrder(null), 350)
  }

  return (
    <AnimatePresence>
      {isCartOpen && (
        <div className="fixed inset-0 z-50 flex justify-end">
          {/* Backdrop */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeDrawer}
            className="absolute inset-0 bg-[#12100E]/55 backdrop-blur-xs"
          />

          {/* Slide-over Panel */}
          <motion.aside
            initial={{ x: '100%' }}
            animate={{ x: 0 }}
            exit={{ x: '100%' }}
            transition={{ type: 'spring', stiffness: 320, damping: 34 }}
            className="relative w-full max-w-md bg-[#FBF8F3] text-[#1C1917] h-full shadow-2xl flex flex-col border-l border-stone-900/10"
          >
            {/* Header */}
            <div className="px-6 py-5 border-b border-stone-900/10 flex items-center justify-between">
              <div className="flex items-center gap-2.5">
                <ShoppingBag className="w-5 h-5 text-[#C65D3B]" />
                <h2 className="font-serif text-2xl font-medium">Kitchen Bag</h2>
              </div>
              <button
                onClick={closeDrawer}
                aria-label="Close bag"
                className="w-9 h-9 rounded-full hover:bg-stone-900/5 flex items-center justify-center cursor-pointer"
              >
                <X className="w-4 h-4" />
              </button>
            </div>

            {/* Body */}
            {confirmedOrder ? (
              <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-5">
                <motion.div
                  initial={{ scale: 0.6, opacity: 0 }}
                  animate={{ scale: 1, opacity: 1 }}
                  transition={{ type: 'spring', stiffness: 260, damping: 20 }}
                  className="w-16 h-16 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center"
                >
                  <CheckCircle2 className="w-9 h-9" />
                </motion.div>

                <div className="space-y-1.5">
                  <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#C65D3B]">
                    Order {confirmedOrder.id}
                  </p>
                  <h3 className="font-serif text-3xl font-medium">Fired in the Kitchen</h3>
                  <p className="text-sm text-stone-600 max-w-xs mx-auto">
                    Your order is being crafted fresh and sealed for delivery to{' '}
                    <span className="font-medium text-stone-900">{confirmedOrder.address}</span>.
                  </p>
                </div>

                <div className="w-full rounded-2xl bg-white border border-stone-900/10 p-4 text-left space-y-2">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-stone-500">Status</span>
                    <span className="text-emerald-700 font-semibold">
                      ● {confirmedOrder.status}
                    </span>
                  </div>
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="text-stone-500">Total Paid</span>
                    <span className="font-semibold text-stone-900">
                      ${confirmedOrder.total.toFixed(2)}
                    </span>
                  </div>
                </div>

                <button
                  onClick={closeDrawer}
                  className="px-7 py-3 rounded-full bg-[#1C1917] text-[#FBF8F3] text-sm font-medium cursor-pointer"
                >
                  Continue Exploring
                </button>
              </div>
            ) : cart.length === 0 ? (
              <div className="flex-1 p-8 flex flex-col items-center justify-center text-center space-y-4">
                <div className="w-16 h-16 rounded-full bg-stone-900/[0.05] flex items-center justify-center text-stone-400">
                  <ShoppingBag className="w-7 h-7" />
                </div>
                <div className="space-y-1">
                  <p className="font-serif text-2xl text-stone-800">Your bag is empty</p>
                  <p className="text-sm text-stone-500 max-w-xs">
                    Add a truffle smash burger, wood-fired sourdough pizza, or ceremonial
                    matcha to begin.
                  </p>
                </div>
                <button
                  onClick={() => {
                    closeDrawer()
                    document.getElementById('menu')?.scrollIntoView({ behavior: 'smooth' })
                  }}
                  className="px-6 py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium cursor-pointer"
                >
                  Browse Menu
                </button>
              </div>
            ) : (
              <>
                {/* Free delivery progress */}
                <div className="px-6 py-3.5 bg-[#F2ECE3] border-b border-stone-900/8">
                  <p className="text-xs text-stone-700 mb-2">
                    {cartSubtotal >= FREE_DELIVERY_THRESHOLD ? (
                      <span className="font-medium text-emerald-800">
                        You unlocked complimentary insulated courier delivery!
                      </span>
                    ) : (
                      <>
                        Add{' '}
                        <span className="font-mono font-semibold">
                          ${(FREE_DELIVERY_THRESHOLD - cartSubtotal).toFixed(2)}
                        </span>{' '}
                        more for complimentary delivery
                      </>
                    )}
                  </p>
                  <div className="h-1.5 rounded-full bg-stone-900/10 overflow-hidden">
                    <motion.div
                      animate={{ width: `${freeDeliveryProgress}%` }}
                      className="h-full rounded-full bg-[#C65D3B]"
                    />
                  </div>
                </div>

                {/* Items List */}
                <div className="flex-1 overflow-y-auto px-6 py-4 space-y-4">
                  <AnimatePresence initial={false}>
                    {cart.map((item) => {
                      const itemUnit =
                        item.dish.price +
                        item.selectedAddons.reduce((s, a) => s + a.price, 0)
                      return (
                        <motion.div
                          key={item.cartKey}
                          layout
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          exit={{ opacity: 0, x: 40 }}
                          className="flex gap-3.5 p-3 rounded-2xl bg-white border border-stone-900/8 shadow-2xs"
                        >
                          <img
                            src={item.dish.image}
                            alt={item.dish.name}
                            className="w-20 h-20 rounded-xl object-cover shrink-0"
                          />
                          <div className="flex-1 min-w-0 flex flex-col justify-between">
                            <div className="flex items-start justify-between gap-2">
                              <div className="min-w-0">
                                <h4 className="font-serif text-lg font-medium leading-tight truncate">
                                  {item.dish.name}
                                </h4>
                                {item.selectedAddons.length > 0 && (
                                  <p className="text-[11px] text-stone-500 truncate mt-0.5">
                                    + {item.selectedAddons.map((a) => a.name).join(', ')}
                                  </p>
                                )}
                                {item.notes && (
                                  <p className="text-[11px] italic text-stone-400 truncate">
                                    &ldquo;{item.notes}&rdquo;
                                  </p>
                                )}
                              </div>
                              <button
                                onClick={() => removeFromCart(item.cartKey)}
                                aria-label="Remove item"
                                className="text-stone-400 hover:text-rose-600 p-1 cursor-pointer"
                              >
                                <Trash2 className="w-3.5 h-3.5" />
                              </button>
                            </div>

                            <div className="flex items-center justify-between pt-2">
                              <span className="font-mono text-xs font-semibold">
                                ${(itemUnit * item.quantity).toFixed(2)}
                              </span>
                              <div className="inline-flex items-center gap-2 rounded-full border border-stone-900/10 px-1.5 py-0.5">
                                <button
                                  onClick={() => updateCartQty(item.cartKey, -1)}
                                  className="w-6 h-6 rounded-full hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                                >
                                  <Minus className="w-3 h-3" />
                                </button>
                                <span className="font-mono text-xs w-4 text-center">
                                  {item.quantity}
                                </span>
                                <button
                                  onClick={() => updateCartQty(item.cartKey, 1)}
                                  className="w-6 h-6 rounded-full hover:bg-stone-100 flex items-center justify-center cursor-pointer"
                                >
                                  <Plus className="w-3 h-3" />
                                </button>
                              </div>
                            </div>
                          </div>
                        </motion.div>
                      )
                    })}
                  </AnimatePresence>
                </div>

                {/* Footer Checkout Form */}
                <div className="p-6 border-t border-stone-900/10 bg-white/80 space-y-4">
                  {/* Promo Code */}
                  <form onSubmit={applyPromo} className="flex gap-2">
                    <div className="relative flex-1">
                      <Tag className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        value={promoInput}
                        onChange={(e) => setPromoInput(e.target.value)}
                        placeholder="Promo code (try MASA20)"
                        className="w-full pl-9 pr-3 py-2 rounded-full border border-stone-900/12 text-xs focus:outline-none focus:border-stone-900/40"
                      />
                    </div>
                    <button
                      type="submit"
                      className="px-4 py-2 rounded-full border border-stone-900/15 text-xs font-semibold hover:bg-stone-100 cursor-pointer"
                    >
                      Apply
                    </button>
                  </form>

                  {/* Delivery Address & Summary */}
                  <form onSubmit={handlePlaceOrder} className="space-y-3">
                    <div className="relative">
                      <MapPin className="w-3.5 h-3.5 text-stone-400 absolute left-3.5 top-1/2 -translate-y-1/2" />
                      <input
                        type="text"
                        required
                        value={address}
                        onChange={(e) => setAddress(e.target.value)}
                        placeholder="Delivery address"
                        className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-stone-900/12 text-xs focus:outline-none focus:border-stone-900/40"
                      />
                    </div>

                    <div className="space-y-1.5 text-xs pt-1">
                      <div className="flex justify-between text-stone-500">
                        <span>Subtotal</span>
                        <span className="font-mono">${cartSubtotal.toFixed(2)}</span>
                      </div>
                      {discount > 0 && (
                        <div className="flex justify-between text-emerald-700 font-medium">
                          <span>Promo (MASA20 -20%)</span>
                          <span className="font-mono">-${discount.toFixed(2)}</span>
                        </div>
                      )}
                      <div className="flex justify-between text-stone-500">
                        <span>Insulated Delivery</span>
                        <span className="font-mono">
                          {deliveryFee === 0 ? 'Free' : `$${deliveryFee.toFixed(2)}`}
                        </span>
                      </div>
                      <div className="flex justify-between text-base font-semibold pt-2 border-t border-stone-900/10">
                        <span>Total</span>
                        <span className="font-mono">${total.toFixed(2)}</span>
                      </div>
                    </div>

                    <motion.button
                      whileTap={{ scale: 0.98 }}
                      disabled={checkingOut}
                      type="submit"
                      className="w-full py-3.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-sm font-medium flex items-center justify-center gap-2 hover:bg-[#C65D3B] transition-colors disabled:opacity-60 cursor-pointer"
                    >
                      {checkingOut ? 'Sending to Kitchen...' : 'Place Order'}
                      {!checkingOut && <ArrowRight className="w-4 h-4" />}
                    </motion.button>
                  </form>
                </div>
              </>
            )}
          </motion.aside>
        </div>
      )}
    </AnimatePresence>
  )
}
