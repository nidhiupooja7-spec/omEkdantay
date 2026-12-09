import mongoose from 'mongoose'

const enquirySchema = new mongoose.Schema(
  {
    name: { type: String, required: [true, 'Name is required'], trim: true },
    phone: { type: String, required: [true, 'Phone number is required'], trim: true },
    email: { type: String, default: '', trim: true, lowercase: true },
    service: { type: String, default: '', trim: true },
    message: { type: String, required: [true, 'Message is required'], trim: true },
    status: {
      type: String,
      enum: ['new', 'read', 'replied'],
      default: 'new',
      index: true,
    },
    note: { type: String, default: '', trim: true },
  },
  { timestamps: true },
)

export default mongoose.model('Enquiry', enquirySchema)
