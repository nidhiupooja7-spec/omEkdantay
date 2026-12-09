import mongoose from 'mongoose'

const settingsSchema = new mongoose.Schema(
  {
    key: { type: String, default: 'contact', unique: true },
    companyName: { type: String, default: 'OM Ekdantay Electricals', trim: true },
    address: { type: String, default: '', trim: true },
    principalContact: { type: String, default: '', trim: true },
    phones: { type: [String], default: [] },
    emails: { type: [String], default: [] },
    whatsapp: { type: String, default: '', trim: true },
    mapEmbed: { type: String, default: '', trim: true },
    workingHours: { type: String, default: '', trim: true },
    indiamart: { type: String, default: '', trim: true },
  },
  { timestamps: true },
)

export default mongoose.model('Settings', settingsSchema)
