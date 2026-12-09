import { Router } from 'express'

import Enquiry from '../models/Enquiry.js'
import asyncHandler from '../middleware/asyncHandler.js'

const publicRouter = Router()
const adminRouter = Router()

/* ---------------- Public ---------------- */

publicRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    // Simple honeypot - bots fill hidden fields.
    if (String(req.body?.website || '').trim()) {
      return res.status(201).json({ message: 'Thank you for your enquiry.' })
    }

    const name = String(req.body?.name || '').trim()
    const phone = String(req.body?.phone || '').trim()
    const message = String(req.body?.message || '').trim()

    if (!name) return res.status(400).json({ message: 'Please enter your name.' })
    if (!phone) return res.status(400).json({ message: 'Please enter your phone number.' })
    if (!message) return res.status(400).json({ message: 'Please tell us about your requirement.' })

    const enquiry = await Enquiry.create({
      name,
      phone,
      email: String(req.body?.email || '').trim(),
      service: String(req.body?.service || '').trim(),
      message,
    })

    res.status(201).json({
      message: 'Thank you! Your enquiry has been received. Our team will contact you shortly.',
      id: enquiry._id,
    })
  }),
)

/* ---------------- Admin ---------------- */

adminRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const filter = {}
    const status = String(req.query.status || '').trim()
    const search = String(req.query.q || '').trim()

    if (['new', 'read', 'replied'].includes(status)) filter.status = status
    if (search) {
      const regex = new RegExp(search.replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i')
      filter.$or = [{ name: regex }, { phone: regex }, { email: regex }, { message: regex }]
    }

    const enquiries = await Enquiry.find(filter).sort({ createdAt: -1 }).limit(500).lean()
    res.json(enquiries)
  }),
)

adminRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findById(req.params.id)
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' })
    return res.json(enquiry)
  }),
)

adminRouter.patch(
  '/:id',
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findById(req.params.id)
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' })

    if (req.body?.status !== undefined) {
      const status = String(req.body.status).trim()
      if (!['new', 'read', 'replied'].includes(status)) {
        return res.status(400).json({ message: 'Invalid enquiry status.' })
      }
      enquiry.status = status
    }

    if (req.body?.note !== undefined) enquiry.note = String(req.body.note).trim()

    await enquiry.save()
    res.json(enquiry)
  }),
)

adminRouter.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const enquiry = await Enquiry.findByIdAndDelete(req.params.id)
    if (!enquiry) return res.status(404).json({ message: 'Enquiry not found.' })
    return res.json({ message: 'Enquiry deleted.' })
  }),
)

export { publicRouter as publicEnquiries, adminRouter as adminEnquiries }
