import crypto from 'node:crypto'
import fs from 'node:fs'
import http from 'node:http'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const DATA_DIR = path.join(__dirname, 'data')
const DB_FILE = path.join(DATA_DIR, 'db.json')
const PORT = Number(process.env.PORT || 4000)

fs.mkdirSync(DATA_DIR, { recursive: true })

function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const hash = crypto.scryptSync(password, salt, 64).toString('hex')
  return `${salt}:${hash}`
}

function verifyPassword(password, stored) {
  const [salt, key] = stored.split(':')
  if (!salt || !key) return false
  const derived = crypto.scryptSync(password, salt, 64).toString('hex')
  return crypto.timingSafeEqual(Buffer.from(key, 'hex'), Buffer.from(derived, 'hex'))
}

function getInitials(name) {
  const parts = String(name || 'M').trim().split(/\s+/)
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase()
  return (parts[0][0] + parts[parts.length - 1][0]).toUpperCase()
}

function createSeedDb() {
  return {
    users: [
      {
        id: 'admin-01',
        username: 'admin',
        name: 'Chef Director',
        email: 'admin@masa.kitchen',
        role: 'admin',
        passwordHash: hashPassword('admin'),
        memberSince: '2026',
      },
      {
        id: 'user-01',
        username: 'user',
        name: 'MASA Member',
        email: 'user@masa.kitchen',
        role: 'user',
        passwordHash: hashPassword('user'),
        memberSince: '2026',
      },
    ],
    orders: [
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
    ],
  }
}

function readDb() {
  if (!fs.existsSync(DB_FILE)) {
    const initial = createSeedDb()
    fs.writeFileSync(DB_FILE, JSON.stringify(initial, null, 2))
    return initial
  }
  const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf-8'))
  // Ensure built-in admin and user accounts exist
  let changed = false
  if (!db.users.some((u) => u.username === 'admin')) {
    db.users.unshift(createSeedDb().users[0])
    changed = true
  }
  if (!db.users.some((u) => u.username === 'user')) {
    db.users.unshift(createSeedDb().users[1])
    changed = true
  }
  if (changed) writeDb(db)
  return db
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2))
}

function sendJson(res, status, payload) {
  res.writeHead(status, {
    'Content-Type': 'application/json',
    'Access-Control-Allow-Origin': '*',
    'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
    'Access-Control-Allow-Headers': 'Content-Type',
  })
  res.end(JSON.stringify(payload))
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = ''
    req.on('data', (chunk) => {
      raw += chunk
      if (raw.length > 1e6) req.destroy()
    })
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {})
      } catch {
        reject(new Error('Invalid JSON payload'))
      }
    })
    req.on('error', reject)
  })
}

const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    return sendJson(res, 204, {})
  }

  const url = new URL(req.url || '/', `http://localhost:${PORT}`)

  try {
    if (req.method === 'GET' && url.pathname === '/api/health') {
      return sendJson(res, 200, {
        status: 'ok',
        service: 'masa-kitchen-api',
        timestamp: new Date().toISOString(),
      })
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/register') {
      const { name, username, email, password } = await parseBody(req)
      const normalizedEmail = String(email || '').trim().toLowerCase()
      const cleanUsername = String(username || normalizedEmail.split('@')[0] || '')
        .trim()
        .toLowerCase()
      const cleanName = String(name || '').trim()

      if (cleanName.length < 2 || cleanUsername.length < 2 || String(password || '').length < 4) {
        return sendJson(res, 400, {
          error: 'Please provide a valid name, username/email, and password (4+ chars).',
        })
      }

      const db = readDb()
      if (db.users.some((u) => u.email === normalizedEmail || u.username === cleanUsername)) {
        return sendJson(res, 409, {
          error: 'An account with this username or email already exists.',
        })
      }

      const newUser = {
        id: `usr_${Date.now()}`,
        username: cleanUsername,
        name: cleanName,
        email: normalizedEmail || `${cleanUsername}@masa.kitchen`,
        role: 'user',
        passwordHash: hashPassword(String(password)),
        memberSince: new Date().getFullYear().toString(),
      }
      db.users.push(newUser)
      writeDb(db)

      return sendJson(res, 201, {
        user: {
          id: newUser.id,
          username: newUser.username,
          name: newUser.name,
          email: newUser.email,
          role: newUser.role,
          avatarInitials: getInitials(newUser.name),
          memberSince: newUser.memberSince,
        },
      })
    }

    if (req.method === 'POST' && url.pathname === '/api/auth/login') {
      const { identifier, email, password } = await parseBody(req)
      const lookup = String(identifier || email || '').trim().toLowerCase()
      const db = readDb()
      const found = db.users.find(
        (u) => u.username === lookup || u.email === lookup
      )

      if (!found || !verifyPassword(String(password || ''), found.passwordHash)) {
        return sendJson(res, 401, {
          error: 'Invalid credentials. Try admin / admin or user / user.',
        })
      }

      return sendJson(res, 200, {
        user: {
          id: found.id,
          username: found.username,
          name: found.name,
          email: found.email,
          role: found.role || 'user',
          avatarInitials: getInitials(found.name),
          memberSince: found.memberSince,
        },
      })
    }

    if (req.method === 'GET' && url.pathname === '/api/orders') {
      const db = readDb()
      return sendJson(res, 200, { orders: db.orders })
    }

    if (req.method === 'POST' && url.pathname === '/api/orders') {
      const body = await parseBody(req)
      const db = readDb()
      const order = {
        id: `MS-${Math.floor(100000 + Math.random() * 900000)}`,
        customerName: String(body.customerName || 'Guest Diner'),
        customerEmail: String(body.customerEmail || 'guest@masa.kitchen'),
        items: body.items || [],
        subtotal: Number(body.subtotal || 0),
        discount: Number(body.discount || 0),
        deliveryFee: Number(body.deliveryFee || 0),
        total: Number(body.total || 0),
        address: String(body.address || ''),
        status: 'Preparing',
        createdAt: new Date().toISOString(),
      }
      db.orders.unshift(order)
      writeDb(db)
      return sendJson(res, 201, { order })
    }

    const statusMatch = url.pathname.match(/^\/api\/orders\/([^/]+)\/status$/)
    if (req.method === 'POST' && statusMatch) {
      const orderId = statusMatch[1]
      const { status } = await parseBody(req)
      const db = readDb()
      const idx = db.orders.findIndex((o) => o.id === orderId)
      if (idx === -1) {
        return sendJson(res, 404, { error: 'Order not found' })
      }
      db.orders[idx].status = status
      writeDb(db)
      return sendJson(res, 200, { order: db.orders[idx] })
    }

    return sendJson(res, 404, { error: 'Endpoint not found' })
  } catch (err) {
    return sendJson(res, 500, { error: err instanceof Error ? err.message : 'Server error' })
  }
})

server.listen(PORT, () => {
  console.log(`[MASA API] Local fullstack backend listening at http://localhost:${PORT}`)
})
