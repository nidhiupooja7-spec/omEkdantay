import { Router } from 'express'

import Product from '../models/Product.js'
import asyncHandler from '../middleware/asyncHandler.js'
import { asStringArray } from '../utils/helpers.js'

const publicRouter = Router()
const adminRouter = Router()

const sort = { order: 1, title: 1 }

/* ---------------- Public ---------------- */

publicRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const products = await Product.find({ isActive: true }).sort(sort).lean()
    res.json(products)
  }),
)

/* ---------------- Admin ---------------- */

adminRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const products = await Product.find().sort(sort).lean()
    res.json(products)
  }),
)

adminRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found.' })
    return res.json(product)
  }),
)

adminRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const title = String(req.body?.title || '').trim()
    const category = String(req.body?.category || '').trim()

    if (!title) return res.status(400).json({ message: 'Title is required.' })
    if (!category) return res.status(400).json({ message: 'Category is required.' })

    const product = await Product.create({
      title,
      category,
      description: String(req.body?.description || '').trim(),
      features: asStringArray(req.body?.features),
      image: String(req.body?.image || '').trim(),
      order: Number(req.body?.order ?? 0),
      isActive: req.body?.isActive !== false,
    })

    res.status(201).json(product)
  }),
)

adminRouter.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const product = await Product.findById(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found.' })

    const title = String(req.body?.title ?? product.title).trim()
    const category = String(req.body?.category ?? product.category).trim()

    if (!title) return res.status(400).json({ message: 'Title is required.' })
    if (!category) return res.status(400).json({ message: 'Category is required.' })

    product.title = title
    product.category = category
    product.description = String(req.body?.description ?? product.description).trim()
    if (req.body?.features !== undefined) product.features = asStringArray(req.body.features)
    if (req.body?.image !== undefined) product.image = String(req.body.image).trim()
    if (req.body?.order !== undefined) product.order = Number(req.body.order) || 0
    if (req.body?.isActive !== undefined) product.isActive = Boolean(req.body.isActive)

    await product.save()
    res.json(product)
  }),
)

adminRouter.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const product = await Product.findByIdAndDelete(req.params.id)
    if (!product) return res.status(404).json({ message: 'Product not found.' })
    return res.json({ message: 'Product deleted.' })
  }),
)

export { publicRouter as publicProducts, adminRouter as adminProducts }
