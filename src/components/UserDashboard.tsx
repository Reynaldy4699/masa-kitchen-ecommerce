import { motion } from 'framer-motion'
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

const STATUS_STEPS: OrderStatus[] = [
  'Preparing',
  'Wood-Fired Oven',
  'On the Way',
  'Delivered',
]

type UserTab = 'orders' | 'favorites' | 'profile'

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
  const [savedAddress, setSavedAddress] = useState('Jl. Senopati No. 48, South Jakarta')

  const myOrders = orders.filter(
    (o) =>
      !user ||
      o.customerEmail === user.email ||
      o.customerName === user.name ||
      user.username === 'user'
  )

  const favoriteDishes = dishes.filter((d) => favorites.includes(d.id))
  const totalSpent = myOrders.reduce((sum, o) => sum + o.total, 0)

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
    <div className="min-h-screen bg-[#FBF8F3] text-[#1C1917] relative overflow-x-hidden">
      {/* Subtle drifting ambient background orbs */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="animate-orb-1 absolute -top-24 -right-24 w-[36rem] h-[36rem] rounded-full bg-[#C65D3B]/10 blur-[110px]" />
        <div className="animate-orb-2 absolute bottom-[-10rem] -left-24 w-[38rem] h-[38rem] rounded-full bg-[#3F624D]/10 blur-[110px]" />
        <div className="absolute inset-0 bg-noise opacity-60" />
      </div>

      {/* Top Navigation Bar */}
      <header className="sticky top-0 z-30 bg-[#FBF8F3]/85 backdrop-blur-xl border-b border-stone-900/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3 sm:gap-4">
            <button
              onClick={() => setActivePortal('store')}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-stone-900/12 bg-white hover:bg-stone-50 text-xs font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Back to Store
            </button>
            <span className="hidden sm:inline font-serif text-xl font-semibold tracking-tight">
              MASA<span className="text-[#C65D3B]">.</span>{' '}
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] text-stone-500 font-normal ml-1">
                Member Portal
              </span>
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setCartOpen(true)}
              className="inline-flex items-center gap-2 px-3.5 py-2 rounded-full border border-stone-900/12 bg-white text-xs font-medium hover:bg-stone-50 cursor-pointer"
            >
              <ShoppingBag className="w-3.5 h-3.5" />
              Bag
              {cartCount > 0 && (
                <span className="px-1.5 py-0.5 rounded-full bg-[#C65D3B] text-white font-mono text-[10px]">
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

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
        {/* Welcome & Member Summary Banner */}
        <motion.section
          initial={{ opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          className="rounded-[2.25rem] bg-[#1C1917] text-[#FBF8F3] p-7 sm:p-10 relative overflow-hidden shadow-xl"
        >
          <motion.div
            animate={{ scale: [1, 1.12, 1], opacity: [0.25, 0.45, 0.25] }}
            transition={{ duration: 9, repeat: Infinity, ease: 'easeInOut' }}
            className="absolute -right-20 -top-20 w-80 h-80 rounded-full bg-[#C65D3B]/35 blur-[90px] pointer-events-none"
          />

          <div className="relative z-10 flex flex-col lg:flex-row lg:items-center justify-between gap-8">
            <div className="flex items-center gap-5">
              <div className="w-16 h-16 sm:w-20 sm:h-20 rounded-full bg-[#C65D3B] text-[#FBF8F3] font-serif text-2xl sm:text-3xl font-semibold flex items-center justify-center shadow-lg shrink-0">
                {user?.avatarInitials || 'US'}
              </div>
              <div>
                <span className="inline-flex items-center gap-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-[#E7B59B] mb-1">
                  <Sparkles className="w-3 h-3" />
                  Atelier Silver Member • @{user?.username || 'user'}
                </span>
                <h1 className="font-serif text-3xl sm:text-4xl font-medium">
                  Welcome back, {user?.name || 'MASA Member'}
                </h1>
                <p className="text-xs sm:text-sm text-stone-300 mt-1">
                  Track your wood-fired deliveries, reorder signatures, and manage your table
                  preferences.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-3 gap-4 sm:gap-6 pt-5 lg:pt-0 border-t lg:border-t-0 border-white/10">
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                  Orders
                </p>
                <p className="font-serif text-3xl font-medium mt-0.5">{myOrders.length}</p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                  Saved
                </p>
                <p className="font-serif text-3xl font-medium mt-0.5">
                  {favoriteDishes.length}
                </p>
              </div>
              <div>
                <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                  Total Spent
                </p>
                <p className="font-serif text-3xl font-medium mt-0.5">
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
              { id: 'orders', label: 'My Orders & Tracking', icon: Package },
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
                    className="absolute inset-0 rounded-full bg-[#1C1917] -z-10"
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-full bg-white border border-stone-900/10 -z-20" />
                )}
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* Tab 1: Live Orders & History */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            {myOrders.length === 0 ? (
              <div className="rounded-3xl bg-white border border-stone-900/10 p-12 text-center space-y-3">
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
              myOrders.map((order) => {
                const currentStepIndex = Math.max(0, STATUS_STEPS.indexOf(order.status))
                return (
                  <motion.article
                    key={order.id}
                    initial={{ opacity: 0, y: 12 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="rounded-3xl bg-white/90 border border-stone-900/10 p-6 sm:p-7 shadow-xs space-y-6"
                  >
                    <div className="flex flex-wrap items-start justify-between gap-4">
                      <div>
                        <div className="flex items-center gap-2.5">
                          <span className="font-mono text-xs font-semibold text-[#C65D3B]">
                            {order.id}
                          </span>
                          <span className="px-2.5 py-0.5 rounded-full text-[11px] font-medium bg-amber-50 text-amber-800 border border-amber-200/80">
                            {order.status}
                          </span>
                        </div>
                        <p className="text-xs text-stone-500 mt-1 flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5" />
                          {order.address}
                        </p>
                      </div>

                      <div className="flex items-center gap-3">
                        <div className="text-right">
                          <p className="font-mono text-lg font-semibold">
                            ${order.total.toFixed(2)}
                          </p>
                          <p className="text-[11px] text-stone-400">
                            {new Date(order.createdAt).toLocaleDateString()}
                          </p>
                        </div>
                        <button
                          onClick={() => handleReorder(order.id)}
                          className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full border border-stone-900/12 hover:bg-[#1C1917] hover:text-[#FBF8F3] text-xs font-medium transition-colors cursor-pointer"
                        >
                          <RotateCcw className="w-3.5 h-3.5" />
                          Reorder
                        </button>
                      </div>
                    </div>

                    {/* Live 4-Step Order Progress Pipeline */}
                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      {STATUS_STEPS.map((step, idx) => {
                        const completed = idx <= currentStepIndex
                        const isCurrent = idx === currentStepIndex
                        return (
                          <div
                            key={step}
                            className={`rounded-2xl p-3 border transition-colors ${
                              completed
                                ? 'bg-[#FBF8F3] border-[#C65D3B]/35'
                                : 'bg-stone-50/70 border-stone-200/70 opacity-60'
                            }`}
                          >
                            <div className="flex items-center justify-between mb-1.5">
                              <span className="font-mono text-[10px] text-stone-500">
                                0{idx + 1}
                              </span>
                              {idx === 0 && <Clock className="w-3.5 h-3.5 text-[#C65D3B]" />}
                              {idx === 1 && <Flame className="w-3.5 h-3.5 text-[#C65D3B]" />}
                              {idx === 2 && <Truck className="w-3.5 h-3.5 text-[#C65D3B]" />}
                              {idx === 3 && (
                                <CheckCircle2 className="w-3.5 h-3.5 text-emerald-600" />
                              )}
                            </div>
                            <p className="text-xs font-semibold text-stone-900 flex items-center gap-1.5">
                              {isCurrent && order.status !== 'Delivered' && (
                                <span className="w-1.5 h-1.5 rounded-full bg-[#C65D3B] animate-ping" />
                              )}
                              {step}
                            </p>
                          </div>
                        )
                      })}
                    </div>

                    {/* Items summary */}
                    <div className="pt-4 border-t border-stone-900/8 flex flex-wrap gap-2">
                      {order.items.map((item, i) => (
                        <span
                          key={`${order.id}-${i}`}
                          className="px-3 py-1.5 rounded-full bg-stone-100 text-xs text-stone-700"
                        >
                          <strong className="font-mono">{item.quantity}x</strong> {item.name}
                        </span>
                      ))}
                    </div>
                  </motion.article>
                )
              })
            )}
          </div>
        )}

        {/* Tab 2: Saved Favorites */}
        {activeTab === 'favorites' && (
          <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {favoriteDishes.length === 0 ? (
              <div className="col-span-full rounded-3xl bg-white border border-stone-900/10 p-12 text-center space-y-2">
                <p className="font-serif text-2xl">No saved dishes yet</p>
                <p className="text-sm text-stone-500">
                  Tap the heart icon on any burger, pizza, or drink to save it here.
                </p>
              </div>
            ) : (
              favoriteDishes.map((dish) => (
                <div
                  key={dish.id}
                  className="rounded-3xl bg-white border border-stone-900/10 overflow-hidden shadow-xs flex flex-col"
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
                      className="w-full py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-medium hover:bg-[#C65D3B] transition-colors inline-flex items-center justify-center gap-1.5 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      Add to Bag
                    </button>
                  </div>
                </div>
              ))
            )}
          </div>
        )}

        {/* Tab 3: Profile & Rewards */}
        {activeTab === 'profile' && (
          <div className="grid md:grid-cols-2 gap-6">
            <div className="rounded-3xl bg-white border border-stone-900/10 p-6 sm:p-7 space-y-5">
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

            <div className="rounded-3xl bg-white border border-stone-900/10 p-6 sm:p-7 space-y-5">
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
                    className="flex-1 px-4 py-2.5 rounded-xl border border-stone-900/12 text-sm focus:outline-none focus:border-[#C65D3B]"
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
                      20% off any order with code <span className="font-mono font-bold">MASA20</span>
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
