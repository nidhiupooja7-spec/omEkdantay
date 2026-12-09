import { Router } from 'express'

import Service from '../models/Service.js'
import asyncHandler from '../middleware/asyncHandler.js'
import { asStringArray, uniqueSlug } from '../utils/helpers.js'

const publicRouter = Router()
const adminRouter = Router()

const sort = { order: 1, title: 1 }

/* ---------------- Public ---------------- */

publicRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const services = await Service.find({ isActive: true }).sort(sort).lean()
    res.json(services)
  }),
)

publicRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const service = await Service.findOne({ slug: req.params.slug, isActive: true }).lean()
    if (!service) return res.status(404).json({ message: 'Service not found.' })
    return res.json(service)
  }),
)

/* ---------------- Admin ---------------- */

adminRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const services = await Service.find().sort(sort).lean()
    res.json(services)
  }),
)

adminRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id)
    if (!service) return res.status(404).json({ message: 'Service not found.' })
    return res.json(service)
  }),
)

adminRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const title = String(req.body?.title || '').trim()
    if (!title) return res.status(400).json({ message: 'Title is required.' })

    const slug = await uniqueSlug(Service, req.body?.slug || title)
    const service = await Service.create({
      title,
      slug,
      short: String(req.body?.short || '').trim(),
      description: String(req.body?.description || '').trim(),
      offerings: asStringArray(req.body?.offerings),
      iconName: String(req.body?.iconName || 'Zap').trim(),
      image: String(req.body?.image || '').trim(),
      order: Number(req.body?.order ?? 0),
      isActive: req.body?.isActive !== false,
    })

    res.status(201).json(service)
  }),
)

adminRouter.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const service = await Service.findById(req.params.id)
    if (!service) return res.status(404).json({ message: 'Service not found.' })

    const title = String(req.body?.title ?? service.title).trim()
    if (!title) return res.status(400).json({ message: 'Title is required.' })

    const slugBase = req.body?.slug || title
    service.slug = await uniqueSlug(Service, slugBase, service._id)

    service.title = title
    service.short = String(req.body?.short ?? service.short).trim()
    service.description = String(req.body?.description ?? service.description).trim()
    if (req.body?.offerings !== undefined) service.offerings = asStringArray(req.body.offerings)
    if (req.body?.iconName !== undefined) service.iconName = String(req.body.iconName).trim()
    if (req.body?.image !== undefined) service.image = String(req.body.image).trim()
    if (req.body?.order !== undefined) service.order = Number(req.body.order) || 0
    if (req.body?.isActive !== undefined) service.isActive = Boolean(req.body.isActive)

    await service.save()
    res.json(service)
  }),
)

adminRouter.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const service = await Service.findByIdAndDelete(req.params.id)
    if (!service) return res.status(404).json({ message: 'Service not found.' })
    return res.json({ message: 'Service deleted.' })
  }),
)

export { publicRouter as publicServices, adminRouter as adminServices }
