import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  CheckCircle2,
  Clock,
  Flame,
  Heart,
  LogOut,
  MapPin,
  Package,
  Plus,
  Receipt,
  RotateCcw,
  ShoppingBag,
  Sparkles,
  Tag,
  Truck,
  User as UserIcon,
} from 'lucide-react'
import { useState } from 'react'
import { useStore } from '../context/StoreContext'
import type { OrderStatus } from '../types'
import { PortalBackdrop, type PortalAtmosphere } from './PortalBackdrop'

const STATUS_STEPS: {
  status: OrderStatus
  label: string
  detail: string
  icon: typeof Clock
}[] = [
  {
    status: 'Preparing',
    label: 'Order Confirmed',
    detail: 'Ticket received & ingredients prepped fresh.',
    icon: Clock,
  },
  {
    status: 'Wood-Fired Oven',
    label: 'Wood-Fired Hearth',
    detail: 'Seared & baked at 450°C to order.',
    icon: Flame,
  },
  {
    status: 'On the Way',
    label: 'Insulated Courier',
    detail: 'Sealed in vented kraft box & en route.',
    icon: Truck,
  },
  {
    status: 'Delivered',
    label: 'Delivered Warm',
    detail: 'Arrived at your doorstep. Enjoy!',
    icon: CheckCircle2,
  },
]

type UserTab = 'orders' | 'favorites' | 'profile'

const USER_ATMOSPHERES: Record<UserTab, PortalAtmosphere> = {
  orders: {
    bg: '#FAF7F1',
    orbA: 'rgba(198, 93, 59, 0.16)',
    orbB: 'rgba(222, 187, 144, 0.28)',
    orbC: 'rgba(241, 211, 184, 0.25)',
    waveStroke: '#C65D3B',
    accent: '#C65D3B',
  },
  favorites: {
    bg: '#EDF3EC',
    orbA: 'rgba(63, 98, 77, 0.16)',
    orbB: 'rgba(181, 206, 178, 0.34)',
    orbC: 'rgba(222, 232, 218, 0.35)',
    waveStroke: '#3F624D',
    accent: '#3F624D',
  },
  profile: {
    bg: '#F4EDE3',
    orbA: 'rgba(166, 98, 56, 0.15)',
    orbB: 'rgba(218, 194, 164, 0.32)',
    orbC: 'rgba(235, 220, 200, 0.30)',
    waveStroke: '#9A4B2E',
    accent: '#9A4B2E',
  },
}

const STATUS_BADGE: Record<OrderStatus, string> = {
  Preparing: 'bg-amber-50 text-amber-800 border-amber-200',
  'Wood-Fired Oven': 'bg-orange-50 text-[#C65D3B] border-orange-200',
  'On the Way': 'bg-sky-50 text-sky-800 border-sky-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
}

export function UserDashboard() {
  const {
    user,
    orders,
    dishes,
    favorites,
    toggleFavorite,
    addToCart,
    cartCount,
    setCartOpen,
    setActivePortal,
    logout,
    pushToast,
  } = useStore()

  const [activeTab, setActiveTab] = useState<UserTab>('orders')
  const [selectedOrderId, setSelectedOrderId] = useState<string | null>(null)
  const [savedAddress, setSavedAddress] = useState('Jl. Senopati No. 48, South Jakarta')

  const myOrders = orders.filter(
    (o) =>
      !user ||
      o.customerEmail === user.email ||
      o.customerName === user.name ||
      user.username === 'user'
  )

  const selectedOrder =
    myOrders.find((o) => o.id === selectedOrderId) || myOrders[0] || null

  const favoriteDishes = dishes.filter((d) => favorites.includes(d.id))
  const totalSpent = myOrders.reduce((sum, o) => sum + o.total, 0)
  const atmosphere = USER_ATMOSPHERES[activeTab]

  const handleReorder = (orderId: string) => {
    const order = myOrders.find((o) => o.id === orderId)
    if (!order) return
    let added = 0
    for (const item of order.items) {
      const dish = dishes.find((d) => d.id === item.dishId)
      if (dish) {
        addToCart(dish, item.quantity)
        added++
      }
    }
    if (added > 0) setCartOpen(true)
  }

  return (
    <div className="min-h-screen text-[#1C1917] relative overflow-x-hidden">
      <PortalBackdrop atmosphere={atmosphere} />

      {/* Top Frosted Glass Navigation */}
      <header className="sticky top-0 z-30 bg-white/70 backdrop-blur-xl border-b border-stone-900/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setActivePortal('store')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-stone-900/12 bg-white/90 hover:bg-white text-xs font-medium transition-colors shadow-2xs cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Store
            </button>
            <span className="hidden sm:inline font-serif text-xl font-semibold tracking-tight">
              MASA<span style={{ color: atmosphere.accent }}>.</span>{' '}
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500 font-normal ml-1">
                Member Portal
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-stone-900/12 bg-white/90 text-xs font-medium hover:bg-white cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Bag
              {cartCount > 0 && (
                <span
                  className="px-1.5 py-0.5 rounded-full text-white font-mono text-[10px]"
                  style={{ backgroundColor: atmosphere.accent }}
                >
                  {cartCount}
                </span>
              )}
            </button>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium hover:bg-[#C65D3B] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-8 sm:py-10 space-y-8">
        {/* Bright Editorial Welcome Hero */}
        <motion.section
          initial={{ opacity: 0, y: 14 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2.25rem] bg-white/78 backdrop-blur-xl border border-stone-900/10 p-6 sm:p-8 shadow-[0_18px_50px_rgba(28,25,23,0.06)] relative overflow-hidden"
        >
          {/* Rotating minimalist member seal accent */}
          <div className="hidden md:block absolute -right-6 -top-6 w-36 h-36 opacity-20 pointer-events-none">
            <svg viewBox="0 0 120 120" className="w-full h-full animate-spin-slow">
              <defs>
                <path
                  id="userMemberCircle"
                  d="M 60, 60 m -44, 0 a 44,44 0 1,1 88,0 a 44,44 0 1,1 -88,0"
                />
              </defs>
              <text
                fill="#1C1917"
                fontSize="8.5"
                fontFamily="JetBrains Mono, monospace"
                letterSpacing="2.4"
              >
                <textPath href="#userMemberCircle">
                  MASA ATELIER CLUB • MEMBER ACCESS •
                </textPath>
              </text>
            </svg>
          </div>

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-6">
            <div className="flex items-center gap-4 sm:gap-5">
              <motion.div
                animate={{ y: [0, -4, 0] }}
                transition={{ duration: 4.5, repeat: Infinity, ease: 'easeInOut' }}
                className="w-15 h-15 sm:w-18 sm:h-18 rounded-full text-[#FBF8F3] font-serif text-2xl font-semibold flex items-center justify-center shadow-md shrink-0 transition-colors duration-700"
                style={{ backgroundColor: atmosphere.accent }}
              >
                {user?.avatarInitials || 'US'}
              </motion.div>
              <div>
                <span
                  className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] mb-1 transition-colors duration-700"
                  style={{ color: atmosphere.accent }}
                >
                  <Sparkles className="w-3 h-3" />
                  Atelier Silver Member • @{user?.username || 'user'}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium text-[#1C1917]">
                  Welcome back, {user?.name || 'MASA Member'}
                </h1>
                <p className="text-xs sm:text-sm text-stone-500 mt-0.5">
                  Select any order ticket to follow its live journey from our wood-fired oven.
                </p>
              </div>
            </div>

            {/* Compact Metric Pills */}
            <div className="grid grid-cols-3 gap-3 sm:gap-4 shrink-0">
              <div className="rounded-2xl bg-[#FAF7F1]/90 border border-stone-900/8 px-4 py-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  Orders
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {myOrders.length}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF7F1]/90 border border-stone-900/8 px-4 py-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  Saved
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  {favoriteDishes.length}
                </p>
              </div>
              <div className="rounded-2xl bg-[#FAF7F1]/90 border border-stone-900/8 px-4 py-3 text-center">
                <p className="font-mono text-[10px] uppercase tracking-wider text-stone-400">
                  Spent
                </p>
                <p className="font-serif text-2xl sm:text-3xl font-semibold text-[#1C1917]">
                  ${totalSpent.toFixed(0)}
                </p>
              </div>
            </div>
          </div>
        </motion.section>

        {/* Animated Portal Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { id: 'orders', label: 'My Orders & Tracker', icon: Package },
              { id: 'favorites', label: `Saved Dishes (${favoriteDishes.length})`, icon: Heart },
              { id: 'profile', label: 'Profile & Rewards', icon: UserIcon },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#FBF8F3]' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="userPortalTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#1C1917] shadow-sm -z-10"
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-full bg-white/80 border border-stone-900/10 -z-20" />
                )}
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* TAB 1: COMPACT RECEIPT GRID + STICKY VERTICAL ORDER TRACKER */}
        {activeTab === 'orders' && (
          <>
            {myOrders.length === 0 ? (
              <div className="rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-12 text-center space-y-3">
                <p className="font-serif text-2xl">No orders yet</p>
                <p className="text-sm text-stone-500">
                  Explore our wood-fired sourdough pizzas and smash burgers to place your first
                  order.
                </p>
                <button
                  onClick={() => setActivePortal('store')}
                  className="px-6 py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium cursor-pointer"
                >
                  Browse Kitchen Menu
                </button>
              </div>
            ) : (
              <div className="grid lg:grid-cols-12 gap-6 items-start">
                {/* Left Column: Compact 2-Column Receipt Cards */}
                <div className="lg:col-span-7 grid sm:grid-cols-2 gap-4">
                  {myOrders.map((order, idx) => {
                    const isSelected = selectedOrder?.id === order.id
                    const stepIdx = Math.max(
                      0,
                      STATUS_STEPS.findIndex((s) => s.status === order.status)
                    )
                    const progressPct = ((stepIdx + 1) / STATUS_STEPS.length) * 100

                    return (
                      <motion.article
                        key={order.id}
                        initial={{ opacity: 0, y: 14 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ delay: idx * 0.05 }}
                        onClick={() => setSelectedOrderId(order.id)}
                        className={`rounded-3xl p-5 border transition-all cursor-pointer flex flex-col justify-between gap-4 backdrop-blur-md ${
                          isSelected
                            ? 'bg-white border-[#C65D3B] shadow-[0_16px_40px_rgba(198,93,59,0.14)] ring-1 ring-[#C65D3B]/30'
                            : 'bg-white/80 border-stone-900/10 hover:bg-white hover:border-stone-900/20 shadow-xs'
                        }`}
                      >
                        <div className="space-y-3.5">
                          {/* Ticket Top */}
                          <div className="flex items-center justify-between gap-2">
                            <span className="font-mono text-xs font-semibold text-stone-900 inline-flex items-center gap-1.5">
                              <Receipt className="w-3.5 h-3.5 text-[#C65D3B]" />
                              {order.id}
                            </span>
                            <span
                              className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border ${STATUS_BADGE[order.status]}`}
                            >
                              {order.status}
                            </span>
                          </div>

                          {/* Compact Vertical Item List */}
                          <div className="space-y-1.5 py-3 border-y border-dashed border-stone-900/12">
                            {order.items.map((item, i) => (
                              <div
                                key={`${order.id}-${i}`}
                                className="flex items-baseline justify-between gap-2 text-xs"
                              >
                                <span className="text-stone-700 truncate">
                                  <strong className="font-mono text-[#C65D3B]">
                                    {item.quantity}x
                                  </strong>{' '}
                                  {item.name}
                                </span>
                                <span className="font-mono text-[11px] text-stone-500 shrink-0">
                                  ${(item.unitPrice * item.quantity).toFixed(2)}
                                </span>
                              </div>
                            ))}
                          </div>

                          {/* Compact Animated Progress Hairline */}
                          <div className="space-y-1.5">
                            <div className="flex items-center justify-between text-[11px] text-stone-500">
                              <span>Progress</span>
                              <span className="font-mono">{Math.round(progressPct)}%</span>
                            </div>
                            <div className="h-1.5 rounded-full bg-stone-900/8 overflow-hidden">
                              <motion.div
                                initial={{ width: 0 }}
                                animate={{ width: `${progressPct}%` }}
                                transition={{ duration: 0.7 }}
                                className={`h-full rounded-full ${
                                  order.status === 'Delivered'
                                    ? 'bg-emerald-500'
                                    : 'bg-[#C65D3B]'
                                }`}
                              />
                            </div>
                          </div>
                        </div>

                        {/* Ticket Footer */}
                        <div className="flex items-center justify-between pt-1">
                          <div>
                            <p className="font-mono text-base font-semibold text-[#1C1917]">
                              ${order.total.toFixed(2)}
                            </p>
                            <p className="text-[10px] text-stone-400">
                              {new Date(order.createdAt).toLocaleDateString()}
                            </p>
                          </div>
                          <button
                            onClick={(e) => {
                              e.stopPropagation()
                              handleReorder(order.id)
                            }}
                            className="inline-flex items-center gap-1 px-3 py-1.5 rounded-full border border-stone-900/12 bg-[#FAF7F1] hover:bg-[#1C1917] hover:text-[#FBF8F3] text-[11px] font-medium transition-colors cursor-pointer"
                          >
                            <RotateCcw className="w-3 h-3" />
                            Reorder
                          </button>
                        </div>
                      </motion.article>
                    )
                  })}
                </div>

                {/* Right Column: Sticky Live Vertical Order Tracker */}
                {selectedOrder && (
                  <aside className="lg:col-span-5 lg:sticky lg:top-24">
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={selectedOrder.id}
                        initial={{ opacity: 0, y: 10 }}
                        animate={{ opacity: 1, y: 0 }}
                        exit={{ opacity: 0, y: -10 }}
                        transition={{ duration: 0.25 }}
                        className="rounded-[2rem] bg-white/88 backdrop-blur-xl border border-stone-900/10 p-6 sm:p-7 shadow-[0_18px_50px_rgba(28,25,23,0.07)] space-y-6"
                      >
                        <div className="flex items-start justify-between gap-3 pb-4 border-b border-stone-900/10">
                          <div>
                            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#C65D3B]">
                              Live Order Tracker
                            </p>
                            <h2 className="font-serif text-2xl sm:text-3xl font-medium mt-0.5">
                              Order {selectedOrder.id}
                            </h2>
                          </div>
                          <span
                            className={`px-3 py-1 rounded-full text-[11px] font-semibold border ${STATUS_BADGE[selectedOrder.status]}`}
                          >
                            {selectedOrder.status}
                          </span>
                        </div>

                        {/* Vertical Step Timeline */}
                        <div className="relative pl-1 space-y-5">
                          <div className="absolute left-[18px] top-3 bottom-3 w-[1.5px] bg-stone-900/10" />
                          {STATUS_STEPS.map((step, idx) => {
                            const currentIdx = Math.max(
                              0,
                              STATUS_STEPS.findIndex((s) => s.status === selectedOrder.status)
                            )
                            const done = idx <= currentIdx
                            const active = idx === currentIdx
                            const Icon = step.icon
                            return (
                              <div key={step.status} className="relative flex items-start gap-4">
                                <div
                                  className={`relative z-10 w-8 h-8 rounded-full flex items-center justify-center shrink-0 border transition-colors ${
                                    done
                                      ? selectedOrder.status === 'Delivered' && idx === 3
                                        ? 'bg-emerald-600 border-emerald-600 text-white'
                                        : 'bg-[#C65D3B] border-[#C65D3B] text-white'
                                      : 'bg-[#FAF7F1] border-stone-300 text-stone-400'
                                  }`}
                                >
                                  {active && selectedOrder.status !== 'Delivered' && (
                                    <span className="absolute inset-0 rounded-full bg-[#C65D3B] animate-ping opacity-40" />
                                  )}
                                  <Icon className="w-3.5 h-3.5 relative z-10" />
                                </div>
                                <div className={`pt-0.5 ${done ? 'opacity-100' : 'opacity-45'}`}>
                                  <p className="text-sm font-semibold text-stone-900 leading-tight">
                                    {step.label}
                                  </p>
                                  <p className="text-xs text-stone-500 mt-0.5">{step.detail}</p>
                                </div>
                              </div>
                            )
                          })}
                        </div>

                        {/* Delivery & Summary Box */}
                        <div className="rounded-2xl bg-[#FAF7F1] border border-stone-900/8 p-4 space-y-2.5 text-xs">
                          <p className="flex items-start gap-2 text-stone-600">
                            <MapPin className="w-3.5 h-3.5 text-[#C65D3B] shrink-0 mt-0.5" />
                            <span>{selectedOrder.address}</span>
                          </p>
                          <div className="pt-2 border-t border-stone-900/8 flex items-center justify-between font-semibold text-sm">
                            <span>Total Paid</span>
                            <span className="font-mono">${selectedOrder.total.toFixed(2)}</span>
                          </div>
                        </div>

                        <button
                          onClick={() => handleReorder(selectedOrder.id)}
                          className="w-full py-3 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-semibold hover:bg-[#C65D3B] transition-colors inline-flex items-center justify-center gap-2 cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Order These Items Again
                        </button>
                      </motion.div>
                    </AnimatePresence>
                  </aside>
                )}
              </div>
            )}
          </>
        )}

        {/* TAB 2: SAVED FAVORITES */}
        {activeTab === 'favorites' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteDishes.length === 0 ? (
              <div className="col-span-full rounded-3xl bg-white/85 border border-stone-900/10 p-12 text-center space-y-2">
                <p className="font-serif text-2xl">No saved dishes yet</p>
                <p className="text-sm text-stone-500">
                  Tap the heart icon on any burger, pizza, or drink to save it here.
                </p>
              </div>
            ) : (
              favoriteDishes.map((dish) => (
                <motion.div
                  key={dish.id}
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 overflow-hidden shadow-xs flex flex-col"
                >
                  <div className="aspect-[4/3] relative overflow-hidden">
                    <img
                      src={dish.image}
                      alt={dish.name}
                      className="w-full h-full object-cover"
                    />
                    <button
                      onClick={() => toggleFavorite(dish.id)}
                      className="absolute top-3 right-3 w-9 h-9 rounded-full bg-white/90 flex items-center justify-center cursor-pointer"
                    >
                      <Heart className="w-4 h-4 fill-[#C65D3B] text-[#C65D3B]" />
                    </button>
                  </div>
                  <div className="p-5 flex-1 flex flex-col justify-between gap-4">
                    <div>
                      <div className="flex items-baseline justify-between gap-2">
                        <h3 className="font-serif text-xl font-medium">{dish.name}</h3>
                        <span className="font-mono text-sm font-semibold">
                          ${dish.price.toFixed(2)}
                        </span>
                      </div>
                      <p className="text-xs text-stone-500 mt-1">{dish.subtitle}</p>
                    </div>
                    <button
                      onClick={() => addToCart(dish)}
                      className="w-full py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium hover:bg-[#3F624D] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </motion.div>
              ))
            )}
          </div>
        )}

        {/* TAB 3: PROFILE & REWARDS */}
        {activeTab === 'profile' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-6 sm:p-7 space-y-5">
              <h2 className="font-serif text-2xl font-medium">Account Details</h2>
              <div className="space-y-3 text-sm">
                <div className="flex justify-between py-2 border-b border-stone-100">
                  <span className="text-stone-500">Name</span>
                  <span className="font-medium">{user?.name}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-stone-100">
                  <span className="text-stone-500">Username</span>
                  <span className="font-mono">@{user?.username}</span>
                </div>
                <div className="flex justify-between py-2 border-b border-stone-100">
                  <span className="text-stone-500">Email</span>
                  <span className="font-mono text-xs">{user?.email}</span>
                </div>
                <div className="flex justify-between py-2">
                  <span className="text-stone-500">Role</span>
                  <span className="px-2.5 py-0.5 rounded-full bg-stone-100 font-mono text-xs uppercase">
                    {user?.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-6 sm:p-7 space-y-5">
              <h2 className="font-serif text-2xl font-medium">Delivery &amp; Member Perks</h2>
              <div className="space-y-2">
                <label className="font-mono text-[10px] uppercase tracking-widest text-stone-500 block">
                  Default Delivery Address
                </label>
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={savedAddress}
                    onChange={(e) => setSavedAddress(e.target.value)}
                    className="flex-1 px-4 py-2.5 rounded-xl bg-white border border-stone-900/12 text-sm focus:outline-none focus:border-[#C65D3B]"
                  />
                  <button
                    onClick={() => pushToast('Address saved', savedAddress)}
                    className="px-4 py-2.5 rounded-xl bg-[#1C1917] text-[#FBF8F3] text-xs font-medium cursor-pointer"
                  >
                    Save
                  </button>
                </div>
              </div>

              <div className="rounded-2xl bg-[#F3ECE2] p-4 flex items-center justify-between gap-3">
                <div className="flex items-center gap-3">
                  <Tag className="w-5 h-5 text-[#C65D3B]" />
                  <div>
                    <p className="text-xs font-semibold">Active Member Privilege</p>
                    <p className="text-[11px] text-stone-600">
                      20% off any order with code{' '}
                      <span className="font-mono font-bold">MASA20</span>
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    navigator.clipboard?.writeText('MASA20').catch(() => {})
                    pushToast('Code MASA20 copied', 'Apply it in your Kitchen Bag.')
                  }}
                  className="px-3 py-1.5 rounded-full bg-white text-xs font-semibold border border-stone-900/10 cursor-pointer"
                >
                  Copy
                </button>
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
