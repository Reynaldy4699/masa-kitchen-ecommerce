export type DishCategory =
  | 'All'
  | 'Burgers'
  | 'Wood-Fired Pizza'
  | 'Handmade Pasta'
  | 'Sides & Sweets'
  | 'Drinks'

export interface DishAddon {
  id: string
  name: string
  price: number
}

export interface Dish {
  id: string
  name: string
  subtitle: string
  description: string
  category: Exclude<DishCategory, 'All'>
  price: number
  image: string
  rating: number
  reviewsCount: number
  prepTime: string
  calories: number
  tag?: string
  featured?: boolean
  accentColor?: string
  spotlightBg?: string
  addons: DishAddon[]
}

export interface CartItem {
  cartKey: string
  dish: Dish
  quantity: number
  selectedAddons: DishAddon[]
  notes?: string
}

export type UserRole = 'user' | 'admin'

export interface User {
  id: string
  username: string
  name: string
  email: string
  role: UserRole
  avatarInitials: string
  memberSince: string
  mode: 'api' | 'local'
}

export type OrderStatus = 'Preparing' | 'Wood-Fired Oven' | 'On the Way' | 'Delivered'

export interface OrderRecord {
  id: string
  customerName: string
  customerEmail: string
  items: {
    dishId: string
    name: string
    quantity: number
    unitPrice: number
  }[]
  subtotal: number
  discount: number
  deliveryFee: number
  total: number
  status: OrderStatus
  createdAt: string
  address: string
}

export type SectionId =
  | 'hero'
  | 'spotlight'
  | 'menu'
  | 'craft'
  | 'experience'
  | 'reviews'
  | 'footer'

export interface SectionTheme {
  id: SectionId
  label: string
  bg: string
  isDark: boolean
  accent: string
  orbOne: string
  orbTwo: string
}

export interface ToastMessage {
  id: string
  title: string
  description?: string
  type: 'success' | 'info' | 'error'
}
