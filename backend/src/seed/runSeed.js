import 'dotenv/config'

import { connectDB, disconnectDB } from '../config/db.js'
import { seedDatabase } from './index.js'

const run = async () => {
  await connectDB()
  await seedDatabase()
  console.log('[seed] Done.')
  await disconnectDB()
  process.exit(0)
}

run().catch(async (error) => {
  console.error('[seed] Failed:', error)
  await disconnectDB().catch(() => {})
  process.exit(1)
})
