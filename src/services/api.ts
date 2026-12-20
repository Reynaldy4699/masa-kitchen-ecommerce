import { MENU_DISHES } from '../data/menu'
import type { Dish, OrderRecord, OrderStatus, User, UserRole } from '../types'

const API_BASE = import.meta.env.VITE_API_URL || ''
const STORAGE_USERS_KEY = 'masa_users_v2'
const STORAGE_SESSION_KEY = 'masa_session_v2'
const STORAGE_ORDERS_KEY = 'masa_orders_v2'
const STORAGE_DISHES_KEY = 'masa_dishes_v2'

interface StoredUser {
  id: string
  username: string
  name: string
  email: string
  password: string
  role: UserRole
  memberSince: string
}

const SEED_ORDERS: OrderRecord[] = [
  {
    id: 'MS-842910',
    customerName: 'MASA Member',
    customerEmail: 'user@masa.kitchen',
    items: [
      { dishId: 'truffle-wagyu-smash', name: 'Truffle Wagyu Smash', quantity: 2, unitPrice: 16.5 },
      { dishId: 'ceremonial-matcha-yuzu', name: 'Ceremonial Matcha Yuzu', quantity: 1, unitPrice: 6.5 },
    ],
    subtotal: 39.5,
    discount: 7.9,
    deliveryFee: 0,
    total: 31.6,
    status: 'Wood-Fired Oven',
    createdAt: new Date(Date.now() - 1000 * 60 * 14).toISOString(),
    address: 'Jl. Senopati No. 48, South Jakarta',
  },
  {
    id: 'MS-842874',
    customerName: 'Nadia Kusuma',
    customerEmail: 'nadia@studio.id',
    items: [
      { dishId: 'margherita-bufala', name: 'Margherita di Bufala', quantity: 1, unitPrice: 18.0 },
      { dishId: 'diavola-hot-honey', name: 'Diavola & Hot Honey', quantity: 1, unitPrice: 20.5 },
    ],
    subtotal: 38.5,
    discount: 0,
    deliveryFee: 0,
    total: 38.5,
    status: 'On the Way',
    createdAt: new Date(Date.now() - 1000 * 60 * 38).toISOString(),
    address: 'Jl. Gunawarman No. 19, South Jakarta',
  },
  {
    id: 'MS-842791',
    customerName: 'MASA Member',
    customerEmail: 'user@masa.kitchen',
    items: [
      { dishId: 'tagliatelle-tartufo', name: 'Tagliatelle al Tartufo', quantity: 1, unitPrice: 21.0 },
      { dishId: 'espresso-tiramisu', name: 'Atelier Tiramisu', quantity: 1, unitPrice: 9.5 },
    ],
    subtotal: 30.5,
    discount: 0,
    deliveryFee: 3.5,
    total: 34.0,
    status: 'Delivered',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 26).toISOString(),
    address: 'Jl. Senopati No. 48, South Jakarta',
  },
]

function getInitials(name: string): string {
  const parts = name.trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

async function tryFetch<T>(path: string, options?: RequestInit): Promise<T | null> {
  const url = `${API_BASE}${path}`
  try {
    const controller = new AbortController()
    const timeout = window.setTimeout(() => controller.abort(), 1400)
    const res = await fetch(url, {
      ...options,
      signal: controller.signal,
      headers: {
        'Content-Type': 'application/json',
        ...(options?.headers || {}),
      },
    })
    window.clearTimeout(timeout)
    if (!res.ok) {
      const errBody = await res.json().catch(() => null)
      if (errBody && errBody.error) {
        throw new Error(errBody.error)
      }
      return null
    }
    return (await res.json()) as T
  } catch (err) {
    if (
      err instanceof Error &&
      !['AbortError', 'TypeError'].includes(err.name) &&
      err.message !== 'Failed to fetch'
    ) {
      throw err
    }
    return null
  }
}

export async function checkBackendHealth(): Promise<boolean> {
  try {
    const res = await tryFetch<{ status: string }>('/api/health')
    return res?.status === 'ok'
  } catch {
    return false
  }
}

export function getSavedDishes(): Dish[] {
  try {
    const raw = localStorage.getItem(STORAGE_DISHES_KEY)
    if (raw) {
      const parsed = JSON.parse(raw) as Dish[]
      if (parsed.length > 0) return parsed
    }
  } catch {
    // ignore
  }
  return MENU_DISHES
}

export function saveDishesLocally(dishes: Dish[]): void {
  localStorage.setItem(STORAGE_DISHES_KEY, JSON.stringify(dishes))
}

export async function fetchMenuDishes(): Promise<Dish[]> {
  try {
    const data = await tryFetch<{ dishes: Dish[] }>('/api/menu')
    if (data?.dishes?.length) {
      return data.dishes
    }
  } catch {
    // fallback
  }
  return getSavedDishes()
}

export function getSavedSession(): User | null {
  try {
    const raw = localStorage.getItem(STORAGE_SESSION_KEY)
    return raw ? (JSON.parse(raw) as User) : null
  } catch {
    return null
  }
}

export function saveSession(user: User | null): void {
  if (!user) {
    localStorage.removeItem(STORAGE_SESSION_KEY)
  } else {
    localStorage.setItem(STORAGE_SESSION_KEY, JSON.stringify(user))
  }
}

export async function loginAccount(identifier: string, password: string): Promise<User> {
  const normalized = identifier.trim().toLowerCase()

  // 1. Try local Node.js backend first
  const apiRes = await tryFetch<{ user: Omit<User, 'mode'> }>('/api/auth/login', {
    method: 'POST',
    body: JSON.stringify({ identifier: normalized, email: normalized, password }),
  })
  if (apiRes?.user) {
    const user: User = { ...apiRes.user, mode: 'api' }
    saveSession(user)
    return user
  }

  // 2. Static / GitHub Pages fallback
  await new Promise((r) => setTimeout(r, 420))

  // Built-in Admin Account: admin / admin
  if ((normalized === 'admin' || normalized === 'admin@masa.kitchen') && password === 'admin') {
    const adminUser: User = {
      id: 'admin-01',
      username: 'admin',
      name: 'Chef Director',
      email: 'admin@masa.kitchen',
      role: 'admin',
      avatarInitials: 'AD',
      memberSince: '2026',
      mode: 'local',
    }
    saveSession(adminUser)
    return adminUser
  }

  // Built-in User Account: user / user
  if ((normalized === 'user' || normalized === 'user@masa.kitchen') && password === 'user') {
    const regularUser: User = {
      id: 'user-01',
      username: 'user',
      name: 'MASA Member',
      email: 'user@masa.kitchen',
      role: 'user',
      avatarInitials: 'US',
      memberSince: '2026',
      mode: 'local',
    }
    saveSession(regularUser)
    return regularUser
  }

  const users: StoredUser[] = JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]')
  const found = users.find(
    (u) => u.email === normalized || u.username.toLowerCase() === normalized
  )
  if (!found || found.password !== password) {
    throw new Error('Invalid credentials. Use admin/admin or user/user, or create an account.')
  }

  const user: User = {
    id: found.id,
    username: found.username,
    name: found.name,
    email: found.email,
    role: found.role,
    avatarInitials: getInitials(found.name),
    memberSince: found.memberSince,
    mode: 'local',
  }
  saveSession(user)
  return user
}

export async function registerAccount(
  name: string,
  usernameOrEmail: string,
  password: string
): Promise<User> {
  const cleanName = name.trim()
  const raw = usernameOrEmail.trim().toLowerCase()
  const isEmail = raw.includes('@')
  const username = isEmail ? raw.split('@')[0] : raw
  const email = isEmail ? raw : `${raw}@masa.kitchen`

  // 1. Try local Node.js backend first
  const apiRes = await tryFetch<{ user: Omit<User, 'mode'> }>('/api/auth/register', {
    method: 'POST',
    body: JSON.stringify({ name: cleanName, username, email, password }),
  })
  if (apiRes?.user) {
    const user: User = { ...apiRes.user, mode: 'api' }
    saveSession(user)
    return user
  }

  // 2. Static / GitHub Pages fallback
  await new Promise((r) => setTimeout(r, 450))

  if (username === 'admin' || username === 'user') {
    throw new Error(`Username "${username}" is reserved for demo login. Please choose another.`)
  }

  const users: StoredUser[] = JSON.parse(localStorage.getItem(STORAGE_USERS_KEY) || '[]')
  if (users.some((u) => u.email === email || u.username === username)) {
    throw new Error('An account with this username or email already exists.')
  }

  const newStored: StoredUser = {
    id: `usr_${Date.now()}`,
    username,
    name: cleanName,
    email,
    password,
    role: 'user',
    memberSince: new Date().getFullYear().toString(),
  }
  users.push(newStored)
  localStorage.setItem(STORAGE_USERS_KEY, JSON.stringify(users))

  const user: User = {
    id: newStored.id,
    username: newStored.username,
    name: newStored.name,
    email: newStored.email,
    role: newStored.role,
    avatarInitials: getInitials(newStored.name),
    memberSince: newStored.memberSince,
    mode: 'local',
  }
  saveSession(user)
  return user
}

export function getLocalOrders(): OrderRecord[] {
  try {
    const raw = localStorage.getItem(STORAGE_ORDERS_KEY)
    if (raw) {
      return JSON.parse(raw) as OrderRecord[]
    }
    localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(SEED_ORDERS))
    return SEED_ORDERS
  } catch {
    return SEED_ORDERS
  }
}

export async function fetchOrders(): Promise<OrderRecord[]> {
  try {
    const res = await tryFetch<{ orders: OrderRecord[] }>('/api/orders')
    if (res?.orders?.length) return res.orders
  } catch {
    // fallback
  }
  return getLocalOrders()
}

export async function submitOrder(
  payload: Omit<OrderRecord, 'id' | 'status' | 'createdAt'>
): Promise<OrderRecord> {
  const apiRes = await tryFetch<{ order: OrderRecord }>('/api/orders', {
    method: 'POST',
    body: JSON.stringify(payload),
  })
  if (apiRes?.order) {
    const existing = getLocalOrders()
    localStorage.setItem(
      STORAGE_ORDERS_KEY,
      JSON.stringify([apiRes.order, ...existing].slice(0, 30))
    )
    return apiRes.order
  }

  await new Promise((r) => setTimeout(r, 450))
  const localOrder: OrderRecord = {
    ...payload,
    id: `MS-${Math.floor(100000 + Math.random() * 900000)}`,
    status: 'Preparing',
    createdAt: new Date().toISOString(),
  }

  const existing = getLocalOrders()
  localStorage.setItem(
    STORAGE_ORDERS_KEY,
    JSON.stringify([localOrder, ...existing].slice(0, 30))
  )
  return localOrder
}

export async function updateOrderStatusApi(
  orderId: string,
  status: OrderStatus
): Promise<void> {
  await tryFetch(`/api/orders/${orderId}/status`, {
    method: 'POST',
    body: JSON.stringify({ status }),
  })
  const existing = getLocalOrders()
  const updated = existing.map((o) => (o.id === orderId ? { ...o, status } : o))
  localStorage.setItem(STORAGE_ORDERS_KEY, JSON.stringify(updated))
}
