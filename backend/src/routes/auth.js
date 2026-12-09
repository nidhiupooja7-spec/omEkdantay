import bcrypt from 'bcryptjs'
import { Router } from 'express'

import Admin from '../models/Admin.js'
import asyncHandler from '../middleware/asyncHandler.js'
import auth, { signToken } from '../middleware/auth.js'

const router = Router()

const publicAdmin = (admin) => ({
  id: admin._id.toString(),
  name: admin.name,
  email: admin.email,
  role: admin.role,
})

router.post(
  '/login',
  asyncHandler(async (req, res) => {
    const email = String(req.body?.email || '').trim().toLowerCase()
    const password = String(req.body?.password || '')

    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required.' })
    }

    const admin = await Admin.findOne({ email })
    const passwordOk = admin ? await bcrypt.compare(password, admin.passwordHash) : false

    if (!admin || !passwordOk) {
      return res.status(401).json({ message: 'Invalid email or password.' })
    }

    return res.json({
      token: signToken(admin),
      admin: publicAdmin(admin),
    })
  }),
)

router.get(
  '/me',
  auth,
  asyncHandler(async (req, res) => {
    res.json({ admin: publicAdmin(req.admin) })
  }),
)

router.put(
  '/password',
  auth,
  asyncHandler(async (req, res) => {
    const currentPassword = String(req.body?.currentPassword || '')
    const newPassword = String(req.body?.newPassword || '')

    if (!currentPassword || !newPassword) {
      return res.status(400).json({ message: 'Current and new password are required.' })
    }

    if (newPassword.length < 4) {
      return res.status(400).json({ message: 'New password must be at least 4 characters.' })
    }

    const admin = await Admin.findById(req.admin._id)
    const ok = await bcrypt.compare(currentPassword, admin.passwordHash)

    if (!ok) {
      return res.status(400).json({ message: 'Current password is incorrect.' })
    }

    admin.passwordHash = await bcrypt.hash(newPassword, 10)
    await admin.save()

    res.json({ message: 'Password updated successfully.' })
  }),
)

export default router
