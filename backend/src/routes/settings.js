import { Router } from 'express'

import Settings from '../models/Settings.js'
import asyncHandler from '../middleware/asyncHandler.js'
import { asStringArray } from '../utils/helpers.js'
import { defaultSettings } from '../seed/seedData.js'

const publicRouter = Router()
const adminRouter = Router()

const getSettings = async () => {
  const settings = await Settings.findOneAndUpdate(
    { key: 'contact' },
    { $setOnInsert: defaultSettings },
    { new: true, upsert: true },
  ).lean()

  return settings
}

publicRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json(await getSettings())
  }),
)

adminRouter.get(
  '/',
  asyncHandler(async (req, res) => {
    res.json(await getSettings())
  }),
)

adminRouter.put(
  '/',
  asyncHandler(async (req, res) => {
    const update = {
      companyName: String(req.body?.companyName || '').trim(),
      address: String(req.body?.address || '').trim(),
      principalContact: String(req.body?.principalContact || '').trim(),
      phones: asStringArray(req.body?.phones),
      emails: asStringArray(req.body?.emails),
      whatsapp: String(req.body?.whatsapp || '').trim(),
      mapEmbed: String(req.body?.mapEmbed || '').trim(),
      workingHours: String(req.body?.workingHours || '').trim(),
      indiamart: String(req.body?.indiamart || '').trim(),
    }

    if (!update.companyName) {
      return res.status(400).json({ message: 'Company name is required.' })
    }

    if (update.phones.length === 0) {
      return res.status(400).json({ message: 'At least one phone number is required.' })
    }

    if (update.emails.length === 0) {
      return res.status(400).json({ message: 'At least one email address is required.' })
    }

    const settings = await Settings.findOneAndUpdate(
      { key: 'contact' },
      { $set: update, $setOnInsert: { key: 'contact' } },
      { new: true, upsert: true, runValidators: true },
    )

    res.json(settings)
  }),
)

export { publicRouter as publicSettings, adminRouter as adminSettings }
