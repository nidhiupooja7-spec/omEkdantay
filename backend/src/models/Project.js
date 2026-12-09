import mongoose from 'mongoose'

const projectSchema = new mongoose.Schema(
  {
    title: { type: String, required: [true, 'Title is required'], trim: true },
    slug: { type: String, required: true, unique: true, lowercase: true, trim: true },
    category: { type: String, required: [true, 'Category is required'], trim: true },
    location: { type: String, default: '', trim: true },
    summary: { type: String, default: '', trim: true },
    description: { type: String, default: '', trim: true },
    scope: { type: [String], default: [] },
    image: { type: String, default: '', trim: true },
    order: { type: Number, default: 0 },
    isActive: { type: Boolean, default: true },
  },
  { timestamps: true },
)

export default mongoose.model('Project', projectSchema)
