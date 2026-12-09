import bcrypt from 'bcryptjs'

import Admin from '../models/Admin.js'
import Product from '../models/Product.js'
import Project from '../models/Project.js'
import Service from '../models/Service.js'
import Settings from '../models/Settings.js'
import { defaultSettings, products, projects, services } from './seedData.js'

const ADMIN_EMAIL = (process.env.ADMIN_EMAIL || 'admin').trim().toLowerCase()
const ADMIN_PASSWORD = process.env.ADMIN_PASSWORD || 'admin'

export const seedDatabase = async () => {
  const admin = await Admin.findOne({ email: ADMIN_EMAIL })

  if (!admin) {
    await Admin.create({
      name: 'Administrator',
      email: ADMIN_EMAIL,
      passwordHash: await bcrypt.hash(ADMIN_PASSWORD, 10),
      role: 'admin',
    })
    console.log(`[seed] Admin account created: ${ADMIN_EMAIL}`)
  }

  if ((await Service.countDocuments()) === 0) {
    await Service.insertMany(
      services.map((item, index) => ({ ...item, order: index * 10, isActive: true })),
    )
    console.log(`[seed] Inserted ${services.length} services`)
  }

  if ((await Project.countDocuments()) === 0) {
    await Project.insertMany(
      projects.map((item, index) => ({ ...item, order: index * 10, isActive: true })),
    )
    console.log(`[seed] Inserted ${projects.length} projects`)
  }

  if ((await Product.countDocuments()) === 0) {
    await Product.insertMany(
      products.map((item, index) => ({ ...item, order: index * 10, isActive: true })),
    )
    console.log(`[seed] Inserted ${products.length} products`)
  }

  if (!(await Settings.findOne({ key: 'contact' }))) {
    await Settings.create(defaultSettings)
    console.log('[seed] Default contact settings created')
  }
}
