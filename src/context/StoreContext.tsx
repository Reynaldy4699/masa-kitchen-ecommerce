import React, { createContext, useContext, useEffect, useMemo, useState } from 'react'
import { SECTION_THEMES } from '../data/themes'
import {
  checkBackendHealth,
  fetchMenuDishes,
  fetchOrders,
  getLocalOrders,
  getSavedDishes,
  getSavedSession,
  loginAccount,
  registerAccount,
  saveDishesLocally,
  saveSession,
  submitOrder,
  updateOrderStatusApi,
} from '../services/api'
import type {
  CartItem,
  Dish,
  DishAddon,
  OrderRecord,
  OrderStatus,
  SectionId,
  SectionTheme,
  ToastMessage,
  User,
} from '../types'

export type ActivePortal = 'store' | 'user' | 'admin'

interface StoreContextValue {
  dishes: Dish[]
  cart: CartItem[]
  cartCount: number
  cartSubtotal: number
  favorites: string[]
  user: User | null
  orders: OrderRecord[]
  backendConnected: boolean
  activePortal: ActivePortal
  setActivePortal: (portal: ActivePortal) => void
  activeSection: SectionId
  currentTheme: SectionTheme
  setActiveSection: (id: SectionId) => void
  isCartOpen: boolean
  setCartOpen: (open: boolean) => void
  authModalMode: 'login' | 'register' | null
  openAuthModal: (mode: 'login' | 'register') => void
  closeAuthModal: () => void
  selectedDish: Dish | null
  setSelectedDish: (dish: Dish | null) => void
  addToCart: (dish: Dish, quantity?: number, addons?: DishAddon[], notes?: string) => void
  updateCartQty: (cartKey: string, delta: number) => void
  removeFromCart: (cartKey: string) => void
  clearCart: () => void
  toggleFavorite: (dishId: string) => void
  login: (identifier: string, password: string) => Promise<void>
  register: (name: string, usernameOrEmail: string, password: string) => Promise<void>
  logout: () => void
  placeOrder: (address: string, promoDiscount: number) => Promise<OrderRecord>
  updateOrderStatus: (orderId: string, status: OrderStatus) => Promise<void>
  addMenuDish: (dish: Omit<Dish, 'id' | 'rating' | 'reviewsCount' | 'addons'>) => void
  deleteMenuDish: (dishId: string) => void
  updateMenuDishPrice: (dishId: string, price: number) => void
  toasts: ToastMessage[]
  dismissToast: (id: string) => void
  pushToast: (title: string, description?: string, type?: ToastMessage['type']) => void
}

const StoreContext = createContext<StoreContextValue | null>(null)

const CART_STORAGE_KEY = 'masa_cart_v1'
const FAV_STORAGE_KEY = 'masa_favs_v1'

export function StoreProvider({ children }: { children: React.ReactNode }) {
  const [dishes, setDishes] = useState<Dish[]>(() => getSavedDishes())
  const [cart, setCart] = useState<CartItem[]>(() => {
    try {
      const saved = localStorage.getItem(CART_STORAGE_KEY)
      return saved ? (JSON.parse(saved) as CartItem[]) : []
    } catch {
      return []
    }
  })
  const [favorites, setFavorites] = useState<string[]>(() => {
    try {
      const saved = localStorage.getItem(FAV_STORAGE_KEY)
      return saved ? (JSON.parse(saved) as string[]) : ['truffle-wagyu-smash', 'margherita-bufala']
    } catch {
      return []
    }
  })
  const [user, setUser] = useState<User | null>(() => getSavedSession())
  const [orders, setOrders] = useState<OrderRecord[]>(() => getLocalOrders())
  const [backendConnected, setBackendConnected] = useState(false)
  const [activePortal, setActivePortal] = useState<ActivePortal>('store')
  const [activeSection, setActiveSection] = useState<SectionId>('hero')
  const [isCartOpen, setCartOpen] = useState(false)
  const [authModalMode, setAuthModalMode] = useState<'login' | 'register' | null>(null)
  const [selectedDish, setSelectedDish] = useState<Dish | null>(null)
  const [toasts, setToasts] = useState<ToastMessage[]>([])

  useEffect(() => {
    let mounted = true
    checkBackendHealth().then((ok) => {
      if (mounted) setBackendConnected(ok)
    })
    fetchMenuDishes().then((data) => {
      if (mounted && data.length) setDishes(data)
    })
    fetchOrders().then((data) => {
      if (mounted && data.length) setOrders(data)
    })
    return () => {
      mounted = false
    }
  }, [])

  useEffect(() => {
    localStorage.setItem(CART_STORAGE_KEY, JSON.stringify(cart))
  }, [cart])

  useEffect(() => {
    localStorage.setItem(FAV_STORAGE_KEY, JSON.stringify(favorites))
  }, [favorites])

  const pushToast = (
    title: string,
    description?: string,
    type: ToastMessage['type'] = 'success'
  ) => {
    const id = `t_${Date.now()}_${Math.random().toString(36).slice(2, 6)}`
    setToasts((prev) => [...prev.slice(-2), { id, title, description, type }])
    window.setTimeout(() => {
      setToasts((prev) => prev.filter((t) => t.id !== id))
    }, 3400)
  }

  const dismissToast = (id: string) => {
    setToasts((prev) => prev.filter((t) => t.id !== id))
  }

  const addToCart = (
    dish: Dish,
    quantity = 1,
    selectedAddons: DishAddon[] = [],
    notes = ''
  ) => {
    const addonKey = selectedAddons
      .map((a) => a.id)
      .sort()
      .join(',')
    const cartKey = `${dish.id}::${addonKey}::${notes.trim()}`

    setCart((prev) => {
      const idx = prev.findIndex((i) => i.cartKey === cartKey)
      if (idx > -1) {
        const next = [...prev]
        next[idx] = { ...next[idx], quantity: next[idx].quantity + quantity }
        return next
      }
      return [...prev, { cartKey, dish, quantity, selectedAddons, notes }]
    })

    pushToast(`Added ${dish.name}`, `${quantity}x added to your kitchen bag`, 'success')
  }

  const updateCartQty = (cartKey: string, delta: number) => {
    setCart((prev) =>
      prev
        .map((item) =>
          item.cartKey === cartKey ? { ...item, quantity: item.quantity + delta } : item
        )
        .filter((item) => item.quantity > 0)
    )
  }

  const removeFromCart = (cartKey: string) => {
    setCart((prev) => prev.filter((item) => item.cartKey !== cartKey))
  }

  const clearCart = () => setCart([])

  const toggleFavorite = (dishId: string) => {
    setFavorites((prev) => {
      const exists = prev.includes(dishId)
      const next = exists ? prev.filter((id) => id !== dishId) : [...prev, dishId]
      pushToast(exists ? 'Removed from favorites' : 'Saved to favorites', undefined, 'info')
      return next
    })
  }

  const login = async (identifier: string, password: string) => {
    const loggedIn = await loginAccount(identifier, password)
    setUser(loggedIn)
    setAuthModalMode(null)
    // Open the dedicated role dashboard immediately after login
    setActivePortal(loggedIn.role === 'admin' ? 'admin' : 'user')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    pushToast(
      loggedIn.role === 'admin'
        ? 'Admin Kitchen Console Active'
        : `Welcome back, ${loggedIn.name}`,
      loggedIn.role === 'admin'
        ? 'Signed in as administrator — manage orders & menu.'
        : 'Viewing your personal MASA member portal.',
      'success'
    )
  }

  const register = async (name: string, usernameOrEmail: string, password: string) => {
    const created = await registerAccount(name, usernameOrEmail, password)
    setUser(created)
    setAuthModalMode(null)
    setActivePortal('user')
    window.scrollTo({ top: 0, behavior: 'smooth' })
    pushToast(
      `Account created — welcome, ${created.name.split(' ')[0]}!`,
      'Your MASA member portal is ready.',
      'success'
    )
  }

  const logout = () => {
    saveSession(null)
    setUser(null)
    setActivePortal('store')
    pushToast('Signed out', 'Returned to MASA Storefront.', 'info')
  }

  const cartCount = useMemo(
    () => cart.reduce((sum, item) => sum + item.quantity, 0),
    [cart]
  )

  const cartSubtotal = useMemo(
    () =>
      cart.reduce((sum, item) => {
        const addonsTotal = item.selectedAddons.reduce((a, b) => a + b.price, 0)
        return sum + (item.dish.price + addonsTotal) * item.quantity
      }, 0),
    [cart]
  )

  const placeOrder = async (address: string, promoDiscount: number) => {
    const deliveryFee = cartSubtotal >= 35 ? 0 : 3.5
    const total = Math.max(0, cartSubtotal - promoDiscount + deliveryFee)
    const order = await submitOrder({
      customerName: user?.name || 'Guest Diner',
      customerEmail: user?.email || 'guest@masa.kitchen',
      items: cart.map((c) => ({
        dishId: c.dish.id,
        name: c.dish.name,
        quantity: c.quantity,
        unitPrice:
          c.dish.price + c.selectedAddons.reduce((a, b) => a + b.price, 0),
      })),
      subtotal: cartSubtotal,
      discount: promoDiscount,
      deliveryFee,
      total,
      address,
    })
    setOrders((prev) => [order, ...prev])
    clearCart()
    pushToast(`Order ${order.id} confirmed!`, 'Our wood-fired kitchen is preparing your meal.')
    return order
  }

  const updateOrderStatus = async (orderId: string, status: OrderStatus) => {
    setOrders((prev) => prev.map((o) => (o.id === orderId ? { ...o, status } : o)))
    await updateOrderStatusApi(orderId, status)
    pushToast(`Order ${orderId} updated`, `Kitchen status set to "${status}".`, 'info')
  }

  const addMenuDish = (
    payload: Omit<Dish, 'id' | 'rating' | 'reviewsCount' | 'addons'>
  ) => {
    const newDish: Dish = {
      ...payload,
      id: `dish_${Date.now()}`,
      rating: 4.9,
      reviewsCount: 1,
      addons: [
        { id: 'extra-sauce', name: 'House Signature Dip', price: 2.0 },
      ],
    }
    setDishes((prev) => {
      const next = [newDish, ...prev]
      saveDishesLocally(next)
      return next
    })
    pushToast(`Published "${newDish.name}"`, 'Now live on the storefront menu.')
  }

  const deleteMenuDish = (dishId: string) => {
    setDishes((prev) => {
      const target = prev.find((d) => d.id === dishId)
      const next = prev.filter((d) => d.id !== dishId)
      saveDishesLocally(next)
      if (target) {
        pushToast(`Removed "${target.name}"`, 'Menu updated across storefront.', 'info')
      }
      return next
    })
  }

  const updateMenuDishPrice = (dishId: string, price: number) => {
    if (Number.isNaN(price) || price <= 0) return
    setDishes((prev) => {
      const next = prev.map((d) => (d.id === dishId ? { ...d, price } : d))
      saveDishesLocally(next)
      return next
    })
    pushToast('Dish price updated', `New price $${price.toFixed(2)} is live.`)
  }

  const currentTheme = useMemo(
    () => SECTION_THEMES.find((t) => t.id === activeSection) || SECTION_THEMES[0],
    [activeSection]
  )

  return (
    <StoreContext.Provider
      value={{
        dishes,
        cart,
        cartCount,
        cartSubtotal,
        favorites,
        user,
        orders,
        backendConnected,
        activePortal,
        setActivePortal,
        activeSection,
        currentTheme,
        setActiveSection,
        isCartOpen,
        setCartOpen,
        authModalMode,
        openAuthModal: (mode) => setAuthModalMode(mode),
        closeAuthModal: () => setAuthModalMode(null),
        selectedDish,
        setSelectedDish,
        addToCart,
        updateCartQty,
        removeFromCart,
        clearCart,
        toggleFavorite,
        login,
        register,
        logout,
        placeOrder,
        updateOrderStatus,
        addMenuDish,
        deleteMenuDish,
        updateMenuDishPrice,
        toasts,
        dismissToast,
        pushToast,
      }}
    >
      {children}
    </StoreContext.Provider>
  )
}

export function useStore() {
  const ctx = useContext(StoreContext)
  if (!ctx) throw new Error('useStore must be used inside StoreProvider')
  return ctx
}
