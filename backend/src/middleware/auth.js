import jwt from 'jsonwebtoken'

import Admin from '../models/Admin.js'

export const getJwtSecret = () =>
  process.env.JWT_SECRET || 'omekdantay-dev-secret-change-me'

export const signToken = (admin) =>
  jwt.sign(
    { id: admin._id.toString(), email: admin.email, role: admin.role },
    getJwtSecret(),
    { expiresIn: process.env.JWT_EXPIRES_IN || '7d' },
  )

const auth = async (req, res, next) => {
  try {
    const header = req.headers.authorization || ''
    const token = header.startsWith('Bearer ') ? header.slice(7).trim() : ''

    if (!token) {
      return res.status(401).json({ message: 'Please sign in to continue.' })
    }

    const payload = jwt.verify(token, getJwtSecret())
    const admin = await Admin.findById(payload.id).select('-passwordHash')

    if (!admin) {
      return res.status(401).json({ message: 'Session expired. Please sign in again.' })
    }

    req.admin = admin
    return next()
  } catch {
    return res.status(401).json({ message: 'Invalid or expired session. Please sign in again.' })
  }
}

export default auth
