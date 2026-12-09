import mongoose from 'mongoose'

const serviceSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    short: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    offerings: { type: [String], default: [] },
    iconName: { type: String, default: 'Zap', trim: true },
    image: { type: String, default: '', trim: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export default mongoose.model('Service', serviceSchema)
