import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  BarChart3,
  ChefHat,
  Clock,
  DollarSign,
  Flame,
  LogOut,
  Plus,
  ShoppingBag,
  Trash2,
  Utensils,
} from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { useStore } from '../context/StoreContext'
import type { DishCategory, OrderStatus } from '../types'

const ORDER_STATUSES: OrderStatus[] = [
  'Preparing',
  'Wood-Fired Oven',
  'On the Way',
  'Delivered',
]

const DISH_CATEGORIES: Exclude<DishCategory, 'All'>[] = [
  'Burgers',
  'Wood-Fired Pizza',
  'Handmade Pasta',
  'Sides & Sweets',
  'Drinks',
]

const PRESET_IMAGES = [
  { label: 'Burger', url: './images/truffle-burger.jpg' },
  {
    label: 'Pizza',
    url: 'https://images.unsplash.com/photo-1574071318508-1cdbab80d002?auto=format&fit=crop&w=1200&q=85',
  },
  {
    label: 'Pasta',
    url: 'https://images.unsplash.com/photo-1473093295043-cdd812d0e601?auto=format&fit=crop&w=1200&q=85',
  },
  {
    label: 'Dessert',
    url: 'https://images.unsplash.com/photo-1571877227200-a0d98ea607e9?auto=format&fit=crop&w=1200&q=85',
  },
  {
    label: 'Matcha',
    url: 'https://images.unsplash.com/photo-1515823064-d6e0c04616a7?auto=format&fit=crop&w=1200&q=85',
  },
]

type AdminTab = 'orders' | 'menu' | 'analytics'

export function AdminDashboard() {
  const {
    user,
    orders,
    dishes,
    updateOrderStatus,
    addMenuDish,
    deleteMenuDish,
    updateMenuDishPrice,
    setActivePortal,
    logout,
    backendConnected,
  } = useStore()

  const [activeTab, setActiveTab] = useState<AdminTab>('orders')
  const [statusFilter, setStatusFilter] = useState<'ALL' | OrderStatus>('ALL')
  const [showAddForm, setShowAddForm] = useState(false)

  // New dish form state
  const [newName, setNewName] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')
  const [newCategory, setNewCategory] = useState<Exclude<DishCategory, 'All'>>('Burgers')
  const [newPrice, setNewPrice] = useState('17.50')
  const [newPrep, setNewPrep] = useState('14 min')
  const [newImage, setNewImage] = useState(PRESET_IMAGES[0].url)

  const totalRevenue = useMemo(
    () => orders.reduce((sum, o) => sum + o.total, 0),
    [orders]
  )
  const activeTickets = useMemo(
    () => orders.filter((o) => o.status !== 'Delivered').length,
    [orders]
  )

  const filteredOrders = useMemo(
    () =>
      statusFilter === 'ALL'
        ? orders
        : orders.filter((o) => o.status === statusFilter),
    [orders, statusFilter]
  )

  const categoryStats = useMemo(() => {
    return DISH_CATEGORIES.map((cat) => {
      const catDishes = dishes.filter((d) => d.category === cat)
      const avgPrice =
        catDishes.length > 0
          ? catDishes.reduce((s, d) => s + d.price, 0) / catDishes.length
          : 0
      return {
        category: cat,
        count: catDishes.length,
        avgPrice,
        pct: Math.round((catDishes.length / Math.max(1, dishes.length)) * 100),
      }
    })
  }, [dishes])

  const handleCreateDish = (e: FormEvent) => {
    e.preventDefault()
    const parsedPrice = Number.parseFloat(newPrice)
    if (!newName.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) return

    addMenuDish({
      name: newName.trim(),
      subtitle: newSubtitle.trim() || 'House Artisanal Special • Crafted Fresh',
      description:
        'Limited chef release curated directly from the MASA Kitchen Admin Console.',
      category: newCategory,
      price: parsedPrice,
      image: newImage,
      prepTime: newPrep.trim() || '14 min',
      calories: 620,
      tag: 'Chef Drop',
    })

    setNewName('')
    setNewSubtitle('')
    setNewPrice('17.50')
    setShowAddForm(false)
  }

  return (
    <div className="min-h-screen bg-[#14110F] text-[#FBF8F3] relative overflow-x-hidden">
      {/* Continuously animated warm kitchen ember glow */}
      <div className="fixed inset-0 -z-10 pointer-events-none overflow-hidden">
        <div className="animate-orb-1 absolute -top-28 left-[-6rem] w-[36rem] h-[36rem] rounded-full bg-[#C65D3B]/18 blur-[120px]" />
        <div className="animate-orb-2 absolute bottom-[-10rem] right-[-6rem] w-[38rem] h-[38rem] rounded-full bg-[#E07A5F]/12 blur-[120px]" />
        <div className="absolute inset-0 bg-noise opacity-50" />
      </div>

      {/* Top Console Bar */}
      <header className="sticky top-0 z-30 bg-[#14110F]/85 backdrop-blur-xl border-b border-white/10">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex items-center gap-2">
              <span className="w-8 h-8 rounded-full bg-[#C65D3B] text-[#FBF8F3] flex items-center justify-center">
                <ChefHat className="w-4 h-4" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight">
                MASA<span className="text-[#E07A5F]">.</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-white/10 text-[#E7B59B]">
                Admin Console
              </span>
            </div>

            <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] text-stone-400">
              <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse" />
              {backendConnected ? 'Connected to Node API' : 'Standalone Demo Sync'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActivePortal('store')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-white/15 bg-white/5 hover:bg-white/12 text-xs font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Preview Storefront
            </button>
            <button
              onClick={logout}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full bg-[#FBF8F3] text-[#14110F] text-xs font-semibold hover:bg-[#E7B59B] transition-colors cursor-pointer"
            >
              <LogOut className="w-3.5 h-3.5" />
              <span className="hidden sm:inline">Sign Out</span>
            </button>
          </div>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 sm:px-6 py-10 space-y-8">
        {/* Heading */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-[#E07A5F] mb-2">
              Signed in as @{user?.username || 'admin'} • Full Kitchen Control
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium">
              Kitchen <span className="italic font-normal text-[#E7B59B]">Command</span>
            </h1>
          </div>
          <p className="text-xs text-stone-400 max-w-xs">
            Changes made here to orders and menu prices sync immediately with the live
            storefront and member portal.
          </p>
        </div>

        {/* KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Total Revenue',
              value: `$${totalRevenue.toFixed(2)}`,
              sub: 'From tracked orders',
              icon: DollarSign,
            },
            {
              label: 'Active Tickets',
              value: String(activeTickets),
              sub: `${orders.length} total orders`,
              icon: Flame,
            },
            {
              label: 'Live Menu Items',
              value: String(dishes.length),
              sub: 'Across 5 categories',
              icon: Utensils,
            },
            {
              label: 'Avg Prep Time',
              value: '14 min',
              sub: '450°C Wood-Fired',
              icon: Clock,
            },
          ].map((kpi, idx) => {
            const Icon = kpi.icon
            return (
              <motion.div
                key={kpi.label}
                initial={{ opacity: 0, y: 14 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: idx * 0.06 }}
                className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                    {kpi.label}
                  </span>
                  <span className="w-8 h-8 rounded-full bg-[#E07A5F]/15 text-[#E07A5F] flex items-center justify-center">
                    <Icon className="w-4 h-4" />
                  </span>
                </div>
                <div>
                  <p className="font-serif text-3xl font-medium">{kpi.value}</p>
                  <p className="text-[11px] text-stone-400 mt-0.5">{kpi.sub}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Admin Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { id: 'orders', label: `Live Orders (${orders.length})`, icon: ShoppingBag },
              { id: 'menu', label: `Menu Manager (${dishes.length})`, icon: Utensils },
              { id: 'analytics', label: 'Catalog Insights', icon: BarChart3 },
            ] as const
          ).map((tab) => {
            const Icon = tab.icon
            const active = activeTab === tab.id
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`relative shrink-0 inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-xs sm:text-sm font-medium transition-colors cursor-pointer ${
                  active ? 'text-[#14110F]' : 'text-stone-300 hover:text-white'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="adminConsoleTab"
                    transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                    className="absolute inset-0 rounded-full bg-[#FBF8F3] -z-10"
                  />
                )}
                {!active && (
                  <span className="absolute inset-0 rounded-full bg-white/[0.05] border border-white/10 -z-20" />
                )}
                <Icon className="w-4 h-4" />
                {tab.label}
              </button>
            )
          })}
        </div>

        {/* TAB 1: LIVE ORDERS */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', ...ORDER_STATUSES] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-colors cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#E07A5F] text-[#14110F] font-semibold'
                      : 'bg-white/[0.05] text-stone-300 hover:bg-white/10 border border-white/10'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            <div className="space-y-4">
              {filteredOrders.map((order) => (
                <div
                  key={order.id}
                  className="rounded-3xl bg-white/[0.04] border border-white/10 p-5 sm:p-6 space-y-4"
                >
                  <div className="flex flex-wrap items-start justify-between gap-4">
                    <div>
                      <div className="flex items-center gap-2.5">
                        <span className="font-mono text-sm font-semibold text-[#E7B59B]">
                          {order.id}
                        </span>
                        <span className="text-xs text-stone-400">•</span>
                        <span className="text-sm font-medium">{order.customerName}</span>
                        <span className="text-xs font-mono text-stone-500">
                          ({order.customerEmail})
                        </span>
                      </div>
                      <p className="text-xs text-stone-400 mt-1">{order.address}</p>
                    </div>
                    <div className="text-right">
                      <p className="font-mono text-lg font-semibold">
                        ${order.total.toFixed(2)}
                      </p>
                      <p className="text-[11px] text-stone-500">
                        {new Date(order.createdAt).toLocaleTimeString([], {
                          hour: '2-digit',
                          minute: '2-digit',
                        })}
                      </p>
                    </div>
                  </div>

                  {/* Order items */}
                  <div className="flex flex-wrap gap-2">
                    {order.items.map((item, i) => (
                      <span
                        key={i}
                        className="px-3 py-1 rounded-full bg-white/[0.06] border border-white/10 text-xs text-stone-200"
                      >
                        <strong className="font-mono text-[#E7B59B]">{item.quantity}x</strong>{' '}
                        {item.name}
                      </span>
                    ))}
                  </div>

                  {/* Status Action Switcher */}
                  <div className="pt-3 border-t border-white/10 flex flex-wrap items-center justify-between gap-3">
                    <span className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                      Update Kitchen Stage:
                    </span>
                    <div className="flex flex-wrap gap-1.5">
                      {ORDER_STATUSES.map((st) => {
                        const active = order.status === st
                        return (
                          <button
                            key={st}
                            onClick={() => updateOrderStatus(order.id, st)}
                            className={`px-3 py-1.5 rounded-full text-[11px] font-medium transition-all cursor-pointer ${
                              active
                                ? st === 'Delivered'
                                  ? 'bg-emerald-500 text-[#14110F] font-semibold'
                                  : 'bg-[#E07A5F] text-[#14110F] font-semibold'
                                : 'bg-white/[0.06] text-stone-300 hover:bg-white/12'
                            }`}
                          >
                            {st}
                          </button>
                        )
                      })}
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 2: MENU MANAGER */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex items-center justify-between">
              <p className="text-sm text-stone-300">
                Add seasonal drops, adjust pricing, or archive dishes live.
              </p>
              <button
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#E07A5F] text-[#14110F] text-xs font-semibold hover:bg-[#E7B59B] transition-colors cursor-pointer"
              >
                <Plus className="w-4 h-4" />
                {showAddForm ? 'Cancel' : 'Add New Dish'}
              </button>
            </div>

            <AnimatePresence>
              {showAddForm && (
                <motion.form
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  onSubmit={handleCreateDish}
                  className="overflow-hidden rounded-3xl bg-white/[0.06] border border-white/15 p-6 space-y-4"
                >
                  <h3 className="font-serif text-2xl">Publish New Menu Dish</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-1.5">
                        Dish Name
                      </label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Smoked Brisket Smash"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#14110F] border border-white/15 text-sm focus:outline-none focus:border-[#E07A5F]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-1.5">
                        Subtitle / Ingredients
                      </label>
                      <input
                        type="text"
                        value={newSubtitle}
                        onChange={(e) => setNewSubtitle(e.target.value)}
                        placeholder="12h Smoked Brisket • Pickled Onion"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#14110F] border border-white/15 text-sm focus:outline-none focus:border-[#E07A5F]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-1.5">
                        Category
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) =>
                          setNewCategory(e.target.value as Exclude<DishCategory, 'All'>)
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#14110F] border border-white/15 text-sm focus:outline-none focus:border-[#E07A5F]"
                      >
                        {DISH_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-1.5">
                        Price (USD)
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        min="1"
                        required
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#14110F] border border-white/15 text-sm focus:outline-none focus:border-[#E07A5F]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-1.5">
                        Prep Time
                      </label>
                      <input
                        type="text"
                        value={newPrep}
                        onChange={(e) => setNewPrep(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#14110F] border border-white/15 text-sm focus:outline-none focus:border-[#E07A5F]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-400 mb-1.5">
                        Photo Preset
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {PRESET_IMAGES.map((p) => (
                          <button
                            key={p.label}
                            type="button"
                            onClick={() => setNewImage(p.url)}
                            className={`px-2.5 py-1.5 rounded-lg text-[11px] border cursor-pointer ${
                              newImage === p.url
                                ? 'border-[#E07A5F] bg-[#E07A5F]/20 text-white'
                                : 'border-white/10 text-stone-400 hover:text-white'
                            }`}
                          >
                            {p.label}
                          </button>
                        ))}
                      </div>
                    </div>
                  </div>
                  <div className="pt-2 flex justify-end">
                    <button
                      type="submit"
                      className="px-6 py-2.5 rounded-full bg-[#FBF8F3] text-[#14110F] text-xs font-semibold hover:bg-[#E7B59B] cursor-pointer"
                    >
                      Publish to Live Storefront
                    </button>
                  </div>
                </motion.form>
              )}
            </AnimatePresence>

            <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
              {dishes.map((dish) => (
                <div
                  key={dish.id}
                  className="rounded-3xl bg-white/[0.04] border border-white/10 p-4 flex gap-3.5 items-center"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-20 h-20 rounded-2xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#E7B59B]">
                      {dish.category}
                    </span>
                    <h4 className="font-serif text-lg leading-tight truncate">{dish.name}</h4>
                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            updateMenuDishPrice(dish.id, Math.max(1, Number((dish.price - 1).toFixed(2))))
                          }
                          className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs cursor-pointer"
                          title="Decrease price by $1"
                        >
                          -
                        </button>
                        <span className="font-mono text-xs font-semibold min-w-[46px] text-center">
                          ${dish.price.toFixed(2)}
                        </span>
                        <button
                          onClick={() =>
                            updateMenuDishPrice(dish.id, Number((dish.price + 1).toFixed(2)))
                          }
                          className="w-6 h-6 rounded-full bg-white/10 hover:bg-white/20 text-xs cursor-pointer"
                          title="Increase price by $1"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => deleteMenuDish(dish.id)}
                        aria-label={`Delete ${dish.name}`}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-400 hover:bg-rose-500/10 transition-colors cursor-pointer"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* TAB 3: CATALOG ANALYTICS */}
        {activeTab === 'analytics' && (
          <div className="rounded-3xl bg-white/[0.04] border border-white/10 p-6 sm:p-8 space-y-6">
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                Menu Category Breakdown
              </h2>
              <p className="text-xs text-stone-400 mt-1">
                Live distribution and average pricing across your kitchen catalog.
              </p>
            </div>

            <div className="space-y-5">
              {categoryStats.map((stat, idx) => (
                <div key={stat.category} className="space-y-2">
                  <div className="flex items-center justify-between text-xs sm:text-sm">
                    <span className="font-medium">{stat.category}</span>
                    <span className="font-mono text-stone-400">
                      {stat.count} dishes • avg ${stat.avgPrice.toFixed(2)} ({stat.pct}%)
                    </span>
                  </div>
                  <div className="h-2.5 rounded-full bg-white/10 overflow-hidden">
                    <motion.div
                      initial={{ width: 0 }}
                      animate={{ width: `${Math.max(8, stat.pct)}%` }}
                      transition={{ duration: 0.7, delay: idx * 0.08 }}
                      className="h-full rounded-full bg-gradient-to-r from-[#C65D3B] to-[#E7B59B]"
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
