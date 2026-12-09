import 'dotenv/config'

import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import cors from 'cors'
import express from 'express'
import helmet from 'helmet'
import morgan from 'morgan'

import { connectDB, disconnectDB } from './config/db.js'
import auth from './middleware/auth.js'
import { errorHandler, notFound } from './middleware/error.js'
import { adminEnquiries, publicEnquiries } from './routes/enquiries.js'
import { adminProducts, publicProducts } from './routes/products.js'
import { adminProjects, publicProjects } from './routes/projects.js'
import { adminServices, publicServices } from './routes/services.js'
import { adminSettings, publicSettings } from './routes/settings.js'
import stats from './routes/stats.js'
import upload, { UPLOAD_DIR } from './routes/upload.js'
import authRoutes from './routes/auth.js'
import { seedDatabase } from './seed/index.js'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const PORT = Number(process.env.PORT || 5000)
const FRONTEND_DIST = path.resolve(__dirname, '../../frontend/dist')

const app = express()

app.disable('x-powered-by')
app.use(
  helmet({
    crossOriginResourcePolicy: false,
    contentSecurityPolicy: {
      directives: {
        imgSrc: ["'self'", 'data:', 'https:'],
        frameSrc: ["'self'", 'https://www.google.com', 'https://maps.google.com'],
      },
    },
  }),
)
app.use(
  cors({
    origin(origin, callback) {
      const allowed = (process.env.CLIENT_URL || '')
        .split(',')
        .map((item) => item.trim())
        .filter(Boolean)

      if (
        !origin ||
        allowed.includes(origin) ||
        /^https?:\/\/(localhost|127\.0\.0\.1)(:\d+)?$/.test(origin)
      ) {
        callback(null, true)
        return
      }

      callback(new Error('Not allowed by CORS'))
    },
    credentials: true,
  }),
)
app.use(express.json({ limit: '1mb' }))
app.use(express.urlencoded({ extended: true, limit: '1mb' }))
if (process.env.NODE_ENV !== 'test') app.use(morgan('dev'))

app.use('/uploads', express.static(UPLOAD_DIR, { maxAge: '7d' }))

/* ---------------- API ---------------- */

app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', service: 'OM Ekdantay Electricals API', time: new Date().toISOString() })
})

app.use('/api/auth', authRoutes)
app.use('/api/services', publicServices)
app.use('/api/projects', publicProjects)
app.use('/api/products', publicProducts)
app.use('/api/settings', publicSettings)
app.use('/api/contact', publicEnquiries)

app.use('/api/admin/stats', auth, stats)
app.use('/api/admin/services', auth, adminServices)
app.use('/api/admin/projects', auth, adminProjects)
app.use('/api/admin/products', auth, adminProducts)
app.use('/api/admin/enquiries', auth, adminEnquiries)
app.use('/api/admin/settings', auth, adminSettings)
app.use('/api/admin/upload', auth, upload)

app.use('/api', notFound)

/* ---------------- Production frontend (optional) ---------------- */

if (fs.existsSync(FRONTEND_DIST)) {
  app.use(express.static(FRONTEND_DIST))
  app.get('*', (req, res, next) => {
    if (req.path.startsWith('/api') || req.path.startsWith('/uploads')) return next()
    return res.sendFile(path.join(FRONTEND_DIST, 'index.html'))
  })
}

app.use(notFound)
app.use(errorHandler)

/* ---------------- Start ---------------- */

let server = null

const start = async () => {
  await connectDB()
  await seedDatabase()

  server = app.listen(PORT, () => {
    console.log(`[api] OM Ekdantay admin API running on http://localhost:${PORT}`)
    console.log(`[api] Admin panel: http://localhost:5173/admin`)
  })
}

const shutdown = async (signal) => {
  console.log(`\n[api] ${signal} received, shutting down...`)
  if (server) {
    await new Promise((resolve) => server.close(resolve))
  }
  await disconnectDB()
  process.exit(0)
}

process.on('SIGINT', () => shutdown('SIGINT'))
process.on('SIGTERM', () => shutdown('SIGTERM'))

start().catch(async (error) => {
  console.error('[api] Failed to start:', error.message)
  await disconnectDB().catch(() => {})
  process.exit(1)
})
