import { AnimatePresence, motion } from 'framer-motion'
import {
  ArrowLeft,
  BarChart3,
  CheckCircle2,
  ChefHat,
  Clock,
  DollarSign,
  Flame,
  LogOut,
  MapPin,
  Plus,
  Receipt,
  ShoppingBag,
  Trash2,
  Truck,
  Utensils,
} from 'lucide-react'
import { useMemo, useState, type FormEvent } from 'react'
import { useStore } from '../context/StoreContext'
import type { DishCategory, OrderStatus } from '../types'
import { PortalBackdrop, type PortalAtmosphere } from './PortalBackdrop'

const ORDER_STATUSES: { status: OrderStatus; short: string; icon: typeof Clock }[] = [
  { status: 'Preparing', short: 'Preparing', icon: Clock },
  { status: 'Wood-Fired Oven', short: 'Wood-Fired', icon: Flame },
  { status: 'On the Way', short: 'On the Way', icon: Truck },
  { status: 'Delivered', short: 'Delivered', icon: CheckCircle2 },
]

const STATUS_BADGE: Record<OrderStatus, string> = {
  Preparing: 'bg-amber-50 text-amber-800 border-amber-200',
  'Wood-Fired Oven': 'bg-orange-50 text-[#C65D3B] border-orange-200',
  'On the Way': 'bg-sky-50 text-sky-800 border-sky-200',
  Delivered: 'bg-emerald-50 text-emerald-800 border-emerald-200',
}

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

const ADMIN_ATMOSPHERES: Record<AdminTab, PortalAtmosphere> = {
  orders: {
    bg: '#FAF6EF',
    orbA: 'rgba(198, 93, 59, 0.16)',
    orbB: 'rgba(227, 193, 152, 0.30)',
    orbC: 'rgba(242, 219, 194, 0.25)',
    waveStroke: '#C65D3B',
    accent: '#C65D3B',
  },
  menu: {
    bg: '#ECF2EB',
    orbA: 'rgba(63, 98, 77, 0.16)',
    orbB: 'rgba(182, 207, 179, 0.32)',
    orbC: 'rgba(218, 232, 216, 0.30)',
    waveStroke: '#3F624D',
    accent: '#3F624D',
  },
  analytics: {
    bg: '#ECEFF4',
    orbA: 'rgba(71, 85, 105, 0.14)',
    orbB: 'rgba(191, 206, 224, 0.36)',
    orbC: 'rgba(226, 232, 240, 0.35)',
    waveStroke: '#475569',
    accent: '#334155',
  },
}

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

  const [newName, setNewName] = useState('')
  const [newSubtitle, setNewSubtitle] = useState('')
  const [newCategory, setNewCategory] = useState<Exclude<DishCategory, 'All'>>('Burgers')
  const [newPrice, setNewPrice] = useState('17.50')
  const [newPrep, setNewPrep] = useState('14 min')
  const [newImage, setNewImage] = useState(PRESET_IMAGES[0].url)

  const atmosphere = ADMIN_ATMOSPHERES[activeTab]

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

  const statusBreakdown = useMemo(() => {
    return ORDER_STATUSES.map((s) => ({
      ...s,
      count: orders.filter((o) => o.status === s.status).length,
    }))
  }, [orders])

  const handleCreateDish = (e: FormEvent) => {
    e.preventDefault()
    const parsedPrice = Number.parseFloat(newPrice)
    if (!newName.trim() || Number.isNaN(parsedPrice) || parsedPrice <= 0) return

    addMenuDish({
      name: newName.trim(),
      subtitle: newSubtitle.trim() || 'House Artisanal Special • Crafted Fresh',
      description:
        'Limited chef release curated directly from the MASA Kitchen Admin Studio.',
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
    <div className="min-h-screen text-[#1C1917] relative overflow-x-hidden">
      <PortalBackdrop atmosphere={atmosphere} />

      {/* Bright Frosted Glass Top Bar */}
      <header className="sticky top-0 z-30 bg-white/75 backdrop-blur-xl border-b border-stone-900/8">
        <div className="mx-auto max-w-6xl px-4 sm:px-6 h-16 flex items-center justify-between gap-4">
          <div className="flex items-center gap-3.5">
            <div className="flex items-center gap-2">
              <span
                className="w-8 h-8 rounded-full text-[#FBF8F3] flex items-center justify-center transition-colors duration-700"
                style={{ backgroundColor: atmosphere.accent }}
              >
                <ChefHat className="w-4 h-4" />
              </span>
              <span className="font-serif text-xl font-semibold tracking-tight">
                MASA<span style={{ color: atmosphere.accent }}>.</span>
              </span>
              <span className="font-mono text-[10px] uppercase tracking-[0.18em] px-2.5 py-0.5 rounded-full bg-stone-900/[0.06] text-stone-700">
                Admin Studio
              </span>
            </div>

            <span className="hidden md:inline-flex items-center gap-1.5 font-mono text-[10px] text-stone-500">
              <span className="relative flex h-1.5 w-1.5">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-emerald-500" />
              </span>
              {backendConnected ? 'Connected to Node API' : 'Live Demo Sync'}
            </span>
          </div>

          <div className="flex items-center gap-2.5">
            <button
              onClick={() => setActivePortal('store')}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-full border border-stone-900/12 bg-white/90 hover:bg-white text-xs font-medium transition-colors cursor-pointer"
            >
              <ArrowLeft className="w-3.5 h-3.5" />
              Preview Storefront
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
        {/* Bright Editorial Header Banner */}
        <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
          <div>
            <p
              className="font-mono text-[11px] uppercase tracking-[0.2em] mb-2 transition-colors duration-700"
              style={{ color: atmosphere.accent }}
            >
              Signed in as @{user?.username || 'admin'} • Kitchen Operations
            </p>
            <h1 className="font-serif text-4xl sm:text-5xl font-medium text-[#1C1917] leading-none">
              Kitchen <span className="italic font-normal">Command</span>
            </h1>
          </div>
          <p className="text-xs sm:text-sm text-stone-500 max-w-xs">
            Manage incoming order tickets, adjust live menu pricing, and publish chef drops
            directly to the storefront.
          </p>
        </div>

        {/* Bright Glass KPI Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {[
            {
              label: 'Total Revenue',
              value: `$${totalRevenue.toFixed(2)}`,
              sub: 'Tracked kitchen sales',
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
                className="rounded-3xl bg-white/82 backdrop-blur-md border border-stone-900/10 p-5 shadow-[0_10px_30px_rgba(28,25,23,0.05)] space-y-3"
              >
                <div className="flex items-center justify-between">
                  <span className="font-mono text-[10px] uppercase tracking-widest text-stone-500">
                    {kpi.label}
                  </span>
                  <motion.span
                    animate={{ scale: [1, 1.08, 1] }}
                    transition={{
                      duration: 4,
                      delay: idx * 0.6,
                      repeat: Infinity,
                      ease: 'easeInOut',
                    }}
                    className="w-8 h-8 rounded-full flex items-center justify-center text-[#FBF8F3] transition-colors duration-700"
                    style={{ backgroundColor: atmosphere.accent }}
                  >
                    <Icon className="w-4 h-4" />
                  </motion.span>
                </div>
                <div>
                  <p className="font-serif text-3xl font-semibold text-[#1C1917]">{kpi.value}</p>
                  <p className="text-[11px] text-stone-500 mt-0.5">{kpi.sub}</p>
                </div>
              </motion.div>
            )
          })}
        </div>

        {/* Animated Admin Tabs */}
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {(
            [
              { id: 'orders', label: `Kitchen Tickets (${orders.length})`, icon: ShoppingBag },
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
                  active ? 'text-[#FBF8F3]' : 'text-stone-600 hover:text-stone-900'
                }`}
              >
                {active && (
                  <motion.span
                    layoutId="adminStudioTab"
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

        {/* TAB 1: COMPACT MULTI-COLUMN KITCHEN TICKET CARDS (NO HORIZONTAL STRETCHING!) */}
        {activeTab === 'orders' && (
          <div className="space-y-5">
            <div className="flex flex-wrap items-center gap-2">
              {(['ALL', ...ORDER_STATUSES.map((s) => s.status)] as const).map((st) => (
                <button
                  key={st}
                  onClick={() => setStatusFilter(st)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-mono transition-all cursor-pointer ${
                    statusFilter === st
                      ? 'bg-[#C65D3B] text-white font-semibold shadow-xs'
                      : 'bg-white/80 text-stone-600 hover:bg-white border border-stone-900/10'
                  }`}
                >
                  {st}
                </button>
              ))}
            </div>

            {filteredOrders.length === 0 ? (
              <div className="rounded-3xl bg-white/85 border border-stone-900/10 p-12 text-center">
                <p className="font-serif text-2xl text-stone-800">No orders in this stage</p>
                <p className="text-sm text-stone-500 mt-1">
                  Switch back to ALL to view every active kitchen ticket.
                </p>
              </div>
            ) : (
              <div className="grid md:grid-cols-2 xl:grid-cols-3 gap-5">
                {filteredOrders.map((order, idx) => (
                  <motion.article
                    key={order.id}
                    initial={{ opacity: 0, y: 14 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: idx * 0.05 }}
                    className="rounded-3xl bg-white/88 backdrop-blur-md border border-stone-900/10 p-5 shadow-[0_12px_34px_rgba(28,25,23,0.06)] flex flex-col justify-between gap-4"
                  >
                    <div className="space-y-4">
                      {/* Compact Ticket Header */}
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <div className="flex items-center gap-1.5">
                            <Receipt className="w-3.5 h-3.5 text-[#C65D3B]" />
                            <span className="font-mono text-xs font-semibold text-[#1C1917]">
                              {order.id}
                            </span>
                          </div>
                          <p className="text-sm font-semibold text-stone-900 mt-1">
                            {order.customerName}
                          </p>
                          <p className="font-mono text-[10px] text-stone-400">
                            {new Date(order.createdAt).toLocaleTimeString([], {
                              hour: '2-digit',
                              minute: '2-digit',
                            })}{' '}
                            • {order.customerEmail}
                          </p>
                        </div>

                        <span
                          className={`px-2.5 py-0.5 rounded-full text-[10px] font-semibold border shrink-0 ${STATUS_BADGE[order.status]}`}
                        >
                          {order.status}
                        </span>
                      </div>

                      {/* Itemized Receipt List */}
                      <div className="rounded-2xl bg-[#FAF6EF] border border-stone-900/8 p-3.5 space-y-2">
                        {order.items.map((item, i) => (
                          <div
                            key={i}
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
                        <div className="pt-2 border-t border-dashed border-stone-900/12 flex items-center justify-between text-xs font-semibold">
                          <span>Total</span>
                          <span className="font-mono text-sm text-[#1C1917]">
                            ${order.total.toFixed(2)}
                          </span>
                        </div>
                      </div>

                      {/* Address */}
                      <p className="text-[11px] text-stone-500 flex items-start gap-1.5 leading-snug">
                        <MapPin className="w-3.5 h-3.5 text-[#C65D3B] shrink-0 mt-0.5" />
                        <span>{order.address}</span>
                      </p>
                    </div>

                    {/* Compact 2x2 Stage Selector */}
                    <div className="pt-3 border-t border-stone-900/8 space-y-2">
                      <p className="font-mono text-[10px] uppercase tracking-widest text-stone-400">
                        Kitchen Stage
                      </p>
                      <div className="grid grid-cols-2 gap-1.5">
                        {ORDER_STATUSES.map((stage) => {
                          const active = order.status === stage.status
                          const Icon = stage.icon
                          return (
                            <button
                              key={stage.status}
                              onClick={() => updateOrderStatus(order.id, stage.status)}
                              className={`inline-flex items-center justify-center gap-1.5 px-2.5 py-2 rounded-xl text-[11px] font-medium transition-all cursor-pointer border ${
                                active
                                  ? stage.status === 'Delivered'
                                    ? 'bg-emerald-600 border-emerald-600 text-white shadow-xs'
                                    : 'bg-[#1C1917] border-[#1C1917] text-[#FBF8F3] shadow-xs'
                                  : 'bg-white border-stone-900/10 text-stone-600 hover:border-stone-900/25'
                              }`}
                            >
                              <Icon className="w-3 h-3 shrink-0" />
                              <span className="truncate">{stage.short}</span>
                            </button>
                          )
                        })}
                      </div>
                    </div>
                  </motion.article>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: MENU MANAGER */}
        {activeTab === 'menu' && (
          <div className="space-y-6">
            <div className="flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-stone-600">
                Publish new chef drops, adjust live pricing, or remove dishes instantly.
              </p>
              <button
                onClick={() => setShowAddForm((v) => !v)}
                className="inline-flex items-center gap-1.5 px-5 py-2.5 rounded-full bg-[#3F624D] text-[#FBF8F3] text-xs font-semibold hover:bg-[#1C1917] transition-colors shadow-xs cursor-pointer"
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
                  className="overflow-hidden rounded-3xl bg-white/90 backdrop-blur-md border border-stone-900/12 p-6 shadow-md space-y-4"
                >
                  <h3 className="font-serif text-2xl font-medium">Publish New Menu Dish</h3>
                  <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-4">
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-1.5">
                        Dish Name
                      </label>
                      <input
                        type="text"
                        required
                        value={newName}
                        onChange={(e) => setNewName(e.target.value)}
                        placeholder="Smoked Brisket Smash"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F1] border border-stone-900/12 text-sm focus:outline-none focus:border-[#3F624D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-1.5">
                        Subtitle / Ingredients
                      </label>
                      <input
                        type="text"
                        value={newSubtitle}
                        onChange={(e) => setNewSubtitle(e.target.value)}
                        placeholder="12h Smoked Brisket • Pickled Onion"
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F1] border border-stone-900/12 text-sm focus:outline-none focus:border-[#3F624D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-1.5">
                        Category
                      </label>
                      <select
                        value={newCategory}
                        onChange={(e) =>
                          setNewCategory(e.target.value as Exclude<DishCategory, 'All'>)
                        }
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F1] border border-stone-900/12 text-sm focus:outline-none focus:border-[#3F624D]"
                      >
                        {DISH_CATEGORIES.map((c) => (
                          <option key={c} value={c}>
                            {c}
                          </option>
                        ))}
                      </select>
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-1.5">
                        Price (USD)
                      </label>
                      <input
                        type="number"
                        step="0.5"
                        min="1"
                        required
                        value={newPrice}
                        onChange={(e) => setNewPrice(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F1] border border-stone-900/12 text-sm focus:outline-none focus:border-[#3F624D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-1.5">
                        Prep Time
                      </label>
                      <input
                        type="text"
                        value={newPrep}
                        onChange={(e) => setNewPrep(e.target.value)}
                        className="w-full px-4 py-2.5 rounded-xl bg-[#FAF7F1] border border-stone-900/12 text-sm focus:outline-none focus:border-[#3F624D]"
                      />
                    </div>
                    <div>
                      <label className="block font-mono text-[10px] uppercase tracking-wider text-stone-500 mb-1.5">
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
                                ? 'border-[#3F624D] bg-[#3F624D] text-white'
                                : 'border-stone-900/12 bg-white text-stone-600 hover:border-stone-900/30'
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
                      className="px-6 py-2.5 rounded-full bg-[#1C1917] text-[#FBF8F3] text-xs font-semibold hover:bg-[#3F624D] transition-colors cursor-pointer"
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
                  className="rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-4 flex gap-3.5 items-center shadow-2xs"
                >
                  <img
                    src={dish.image}
                    alt={dish.name}
                    className="w-20 h-20 rounded-2xl object-cover shrink-0"
                  />
                  <div className="flex-1 min-w-0 space-y-1.5">
                    <span className="font-mono text-[10px] uppercase tracking-wider text-[#3F624D]">
                      {dish.category}
                    </span>
                    <h4 className="font-serif text-lg leading-tight truncate text-[#1C1917]">
                      {dish.name}
                    </h4>
                    <div className="flex items-center justify-between pt-1">
                      <div className="inline-flex items-center gap-1.5">
                        <button
                          onClick={() =>
                            updateMenuDishPrice(
                              dish.id,
                              Math.max(1, Number((dish.price - 1).toFixed(2)))
                            )
                          }
                          className="w-6 h-6 rounded-full bg-stone-100 hover:bg-stone-200 text-xs font-semibold cursor-pointer"
                          title="Decrease price by $1"
                        >
                          -
                        </button>
                        <span className="font-mono text-xs font-semibold min-w-[48px] text-center">
                          ${dish.price.toFixed(2)}
                        </span>
                        <button
                          onClick={() =>
                            updateMenuDishPrice(dish.id, Number((dish.price + 1).toFixed(2)))
                          }
                          className="w-6 h-6 rounded-full bg-stone-100 hover:bg-stone-200 text-xs font-semibold cursor-pointer"
                          title="Increase price by $1"
                        >
                          +
                        </button>
                      </div>
                      <button
                        onClick={() => deleteMenuDish(dish.id)}
                        aria-label={`Delete ${dish.name}`}
                        className="p-1.5 rounded-lg text-stone-400 hover:text-rose-600 hover:bg-rose-50 transition-colors cursor-pointer"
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

        {/* TAB 3: CATALOG & ORDER INSIGHTS (CLEAN 2-COLUMN LAYOUT) */}
        {activeTab === 'analytics' && (
          <div className="grid lg:grid-cols-12 gap-6">
            <div className="lg:col-span-7 rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-6 sm:p-7 shadow-xs space-y-6">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                  Menu Category Breakdown
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Live distribution and average pricing across your kitchen catalog.
                </p>
              </div>

              <div className="space-y-5">
                {categoryStats.map((stat, idx) => (
                  <div key={stat.category} className="space-y-2">
                    <div className="flex items-center justify-between text-xs sm:text-sm">
                      <span className="font-medium text-stone-800">{stat.category}</span>
                      <span className="font-mono text-xs text-stone-500">
                        {stat.count} dishes • avg ${stat.avgPrice.toFixed(2)} ({stat.pct}%)
                      </span>
                    </div>
                    <div className="h-2.5 rounded-full bg-slate-900/8 overflow-hidden">
                      <motion.div
                        initial={{ width: 0 }}
                        animate={{ width: `${Math.max(8, stat.pct)}%` }}
                        transition={{ duration: 0.7, delay: idx * 0.08 }}
                        className="h-full rounded-full bg-gradient-to-r from-[#334155] to-[#C65D3B]"
                      />
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="lg:col-span-5 rounded-3xl bg-white/85 backdrop-blur-md border border-stone-900/10 p-6 sm:p-7 shadow-xs space-y-5">
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-medium">
                  Live Stage Pulse
                </h2>
                <p className="text-xs text-stone-500 mt-1">
                  Current snapshot of all kitchen tickets.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3">
                {statusBreakdown.map((item) => {
                  const Icon = item.icon
                  return (
                    <div
                      key={item.status}
                      className="rounded-2xl bg-[#F4F6F9] border border-slate-900/8 p-4 space-y-2"
                    >
                      <div className="flex items-center justify-between">
                        <Icon className="w-4 h-4 text-slate-600" />
                        <span className="font-serif text-2xl font-semibold text-slate-900">
                          {item.count}
                        </span>
                      </div>
                      <p className="text-xs font-medium text-slate-600">{item.short}</p>
                    </div>
                  )
                })}
              </div>
            </div>
          </div>
        )}
      </main>
    </div>
  )
}
