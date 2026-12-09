import { Router } from 'express'

import Project from '../models/Project.js'
import asyncHandler from '../middleware/asyncHandler.js'
import { asStringArray, uniqueSlug } from '../utils/helpers.js'

const publicRouter = Router()
const adminRouter = Router()

const sort = { order: 1, title: 1 }

/* ---------------- Public ---------------- */

publicRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const projects = await Project.find({ isActive: true }).sort(sort).lean()
    res.json(projects)
  }),
)

publicRouter.get(
  '/:slug',
  asyncHandler(async (req, res) => {
    const project = await Project.findOne({ slug: req.params.slug, isActive: true }).lean()
    if (!project) return res.status(404).json({ message: 'Project not found.' })
    return res.json(project)
  }),
)

/* ---------------- Admin ---------------- */

adminRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    const projects = await Project.find().sort(sort).lean()
    res.json(projects)
  }),
)

adminRouter.get(
  '/:id',
  asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Project not found.' })
    return res.json(project)
  }),
)

adminRouter.post(
  '/',
  asyncHandler(async (req, res) => {
    const title = String(req.body?.title || '').trim()
    const category = String(req.body?.category || '').trim()

    if (!title) return res.status(400).json({ message: 'Title is required.' })
    if (!category) return res.status(400).json({ message: 'Category is required.' })

    const slug = await uniqueSlug(Project, req.body?.slug || title)
    const project = await Project.create({
      title,
      slug,
      category,
      location: String(req.body?.location || '').trim(),
      summary: String(req.body?.summary || '').trim(),
      description: String(req.body?.description || '').trim(),
      scope: asStringArray(req.body?.scope),
      image: String(req.body?.image || '').trim(),
      order: Number(req.body?.order ?? 0),
      isActive: req.body?.isActive !== false,
    })

    res.status(201).json(project)
  }),
)

adminRouter.put(
  '/:id',
  asyncHandler(async (req, res) => {
    const project = await Project.findById(req.params.id)
    if (!project) return res.status(404).json({ message: 'Project not found.' })

    const title = String(req.body?.title ?? project.title).trim()
    const category = String(req.body?.category ?? project.category).trim()

    if (!title) return res.status(400).json({ message: 'Title is required.' })
    if (!category) return res.status(400).json({ message: 'Category is required.' })

    project.slug = await uniqueSlug(Project, req.body?.slug || title, project._id)
    project.title = title
    project.category = category
    project.location = String(req.body?.location ?? project.location).trim()
    project.summary = String(req.body?.summary ?? project.summary).trim()
    project.description = String(req.body?.description ?? project.description).trim()
    if (req.body?.scope !== undefined) project.scope = asStringArray(req.body.scope)
    if (req.body?.image !== undefined) project.image = String(req.body.image).trim()
    if (req.body?.order !== undefined) project.order = Number(req.body.order) || 0
    if (req.body?.isActive !== undefined) project.isActive = Boolean(req.body.isActive)

    await project.save()
    res.json(project)
  }),
)

adminRouter.delete(
  '/:id',
  asyncHandler(async (req, res) => {
    const project = await Project.findByIdAndDelete(req.params.id)
    if (!project) return res.status(404).json({ message: 'Project not found.' })
    return res.json({ message: 'Project deleted.' })
  }),
)

export { publicRouter as publicProjects, adminRouter as adminProjects }
