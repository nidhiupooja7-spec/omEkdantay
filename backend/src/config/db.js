import { spawn } from 'node:child_process'
import fs from 'node:fs'
import path from 'node:path'
import { fileURLToPath } from 'node:url'

import { MongoBinary } from 'mongodb-memory-server'
import mongoose from 'mongoose'

const __dirname = path.dirname(fileURLToPath(import.meta.url))
const BACKEND_ROOT = path.resolve(__dirname, '../..')
const DATA_DIR = path.join(BACKEND_ROOT, '.data')
const DB_DIR = path.join(DATA_DIR, 'db')
const LOG_FILE = path.join(DATA_DIR, 'mongod.log')
const BINARY_CACHE = path.join(BACKEND_ROOT, '.cache', 'mongodb-binaries')

const PORT = Number(process.env.MONGO_PORT || 27017)
const DB_NAME = process.env.MONGO_DB_NAME || 'omekdantay'
const LOCAL_URI = `mongodb://127.0.0.1:${PORT}/${DB_NAME}`

let mongodProcess = null
let shuttingDown = false

const sleep = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const tryConnect = async (uri, timeout = 2000) => {
  try {
    await mongoose.connect(uri, { serverSelectionTimeoutMS: timeout })
    return true
  } catch {
    await mongoose.disconnect().catch(() => {})
    return false
  }
}

const startMongod = async () => {
  fs.mkdirSync(DB_DIR, { recursive: true })
  fs.mkdirSync(BINARY_CACHE, { recursive: true })

  console.log('[db] No MongoDB found on port', PORT, '- starting the bundled local MongoDB...')
  const binaryPath = await MongoBinary.getPath({ downloadDir: BINARY_CACHE })
  const logStream = fs.openSync(LOG_FILE, 'a')

  mongodProcess = spawn(
    binaryPath,
    ['--dbpath', DB_DIR, '--port', String(PORT), '--bind_ip', '127.0.0.1'],
    { stdio: ['ignore', logStream, logStream], windowsHide: true },
  )

  mongodProcess.on('exit', (code) => {
    if (!shuttingDown) {
      console.error(`[db] Local MongoDB stopped unexpectedly (code ${code}). See ${LOG_FILE}`)
    }
    mongodProcess = null
  })

  for (let attempt = 1; attempt <= 40; attempt += 1) {
    if (await tryConnect(LOCAL_URI, 1000)) {
      console.log(`[db] Local MongoDB ready at ${LOCAL_URI}`)
      console.log(`[db] Data directory: ${DB_DIR}`)
      return
    }
    await sleep(500)
  }

  throw new Error(
    'Could not start the local MongoDB. Install MongoDB Community Server or set MONGODB_URI in backend/.env.',
  )
}

export const connectDB = async () => {
  const externalUri = process.env.MONGODB_URI?.trim()

  if (externalUri) {
    await mongoose.connect(externalUri, { serverSelectionTimeoutMS: 10000 })
    console.log('[db] Connected to MONGODB_URI')
    return
  }

  // Reuse an already-running MongoDB (local service, Docker, etc.) when available.
  if (await tryConnect(LOCAL_URI, 1500)) {
    console.log(`[db] Connected to existing MongoDB at ${LOCAL_URI}`)
    return
  }

  await startMongod()
}

export const disconnectDB = async () => {
  shuttingDown = true
  await mongoose.disconnect().catch(() => {})

  if (!mongodProcess) return

  const { MongoClient } = await import('mongodb')
  const client = new MongoClient(`mongodb://127.0.0.1:${PORT}/admin`, {
    serverSelectionTimeoutMS: 1500,
  })

  try {
    await client.connect()
    await client.db('admin').command({ shutdown: 1 })
  } catch {
    // mongod closes the socket while shutting down - expected.
  } finally {
    await client.close().catch(() => {})
  }

  await sleep(1200)
  if (mongodProcess) mongodProcess.kill()
  mongodProcess = null
}
