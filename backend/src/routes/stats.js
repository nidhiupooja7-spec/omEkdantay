import { Router } from 'express'

import Enquiry from '../models/Enquiry.js'
import Product from '../models/Product.js'
import Project from '../models/Project.js'
import Service from '../models/Service.js'
import asyncHandler from '../middleware/asyncHandler.js'

const router = Router()

router.get(
  '/',
  asyncHandler(async (req, res) => {
    const [serviceCount, projectCount, productCount, enquiryCount, newEnquiries, recentEnquiries] =
      await Promise.all([
        Service.countDocuments(),
        Project.countDocuments(),
        Product.countDocuments(),
        Enquiry.countDocuments(),
        Enquiry.countDocuments({ status: 'new' }),
        Enquiry.find().sort({ createdAt: -1 }).limit(5).lean(),
      ])

    res.json({
      services: serviceCount,
      projects: projectCount,
      products: productCount,
      enquiries: {
        total: enquiryCount,
        new: newEnquiries,
        read: await Enquiry.countDocuments({ status: 'read' }),
        replied: await Enquiry.countDocuments({ status: 'replied' }),
      },
      recentEnquiries,
    })
  }),
)

export default router
