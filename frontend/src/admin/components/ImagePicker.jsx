import { useRef, useState } from 'react'
import { ImageIcon, Loader2, Upload } from 'lucide-react'
import toast from 'react-hot-toast'

import { api, getErrorMessage } from '../api'
import { resolveImage } from '../../services/api'
import { inputClass } from './Field'

const SUGGESTIONS = [
  '/images/amf-panel.jpg',
  '/images/apfc-panel.jpeg',
  '/images/auto-load-switching.jpeg',
  '/images/battery-charger.jpg',
  '/images/control-panel.jpg',
  '/images/conveyor-automation.jpeg',
  '/images/decorative-pole.jpg',
  '/images/dg-change-over.jpg',
  '/images/dg-gensets.jpg',
  '/images/dg-panel.jpg',
  '/images/feeder-pillar (1).jpeg',
  '/images/feeder-pillar.jpeg',
  '/images/greaves-d2.jpg',
  '/images/greaves-d4.jpg',
  '/images/hero-panels.jpg',
  '/images/hero-stadium-mast.jpg',
  '/images/hero-street-lights.jpg',
  '/images/high-mast (1).jpg',
  '/images/high-mast.jpg',
  '/images/ht-control-pcc.jpg',
  '/images/ht-lt-projects.jpg',
  '/images/industrial-led-lighting.jpg',
  '/images/lt-switch-board.jpeg',
  '/images/mcc-panel.jpg',
  '/images/metering-panel.jpg',
  '/images/mini-high-mast.jpg',
  '/images/mseb-board.jpg',
  '/images/nhai-street-light.jpeg',
  '/images/pcc-panel.jpeg',
  '/images/power-distribution.jpg',
  '/images/project-facade-lighting.jpg',
  '/images/project-high-mast-install.jpg',
  '/images/project-highway-lighting.jpg',
  '/images/project-stadium.jpg',
  '/images/project-toll-plaza.jpg',
  '/images/rnd-test-rigs.jpg',
  '/images/shop-floor-lighting.jpg',
  '/images/stadium-lights.jpg',
  '/images/street-light-pole.jpg',
  '/images/switching-station.jpg',
  '/images/synchronizing-panel.jpeg',
  '/images/testing-panel.jpg',
  '/images/toll-plaza.jpg',
  '/images/transformer.jpg',
]

function ImagePicker({ value, onChange, label = 'Image' }) {
  const fileRef = useRef(null)
  const [uploading, setUploading] = useState(false)

  const uploadFile = async (event) => {
    const file = event.target.files?.[0]
    event.target.value = ''
    if (!file) return

    setUploading(true)
    const form = new FormData()
    form.append('image', file)

    try {
      const { data } = await api.post('/admin/upload', form)
      onChange(data.url)
      toast.success('Image uploaded.')
    } catch (error) {
      toast.error(getErrorMessage(error))
    } finally {
      setUploading(false)
    }
  }

  return (
    <div>
      <span className="block text-[13px] font-semibold text-navy">{label}</span>

      <div className="mt-1.5 flex gap-3">
        <div className="flex h-[74px] w-[104px] shrink-0 items-center justify-center overflow-hidden rounded-lg border border-navy/10 bg-section">
          {value ? (
            <img src={resolveImage(value)} alt="Preview" className="h-full w-full object-cover" />
          ) : (
            <ImageIcon className="h-6 w-6 text-navy/25" />
          )}
        </div>

        <div className="min-w-0 flex-1">
          <input
            type="text"
            value={value}
            onChange={(event) => onChange(event.target.value)}
            placeholder="/images/control-panel.jpg or upload"
            className={inputClass}
            list="admin-image-suggestions"
          />
          <div className="mt-2 flex flex-wrap items-center gap-2">
            <button
              type="button"
              onClick={() => fileRef.current?.click()}
              disabled={uploading}
              className="inline-flex items-center gap-1.5 rounded-md border border-navy/15 px-2.5 py-1.5 text-xs font-semibold text-navy transition hover:border-brand-orange hover:text-brand-orange disabled:opacity-60"
            >
              {uploading ? (
                <Loader2 className="h-3.5 w-3.5 animate-spin" />
              ) : (
                <Upload className="h-3.5 w-3.5" />
              )}
              {uploading ? 'Uploading…' : 'Upload image'}
            </button>
            {value && (
              <button
                type="button"
                onClick={() => onChange('')}
                className="text-xs font-medium text-navy/45 transition hover:text-red-600"
              >
                Clear
              </button>
            )}
            <span className="text-[11px] text-navy/40">JPG, PNG or WEBP · max 5 MB</span>
          </div>
        </div>
      </div>

      <input ref={fileRef} type="file" accept="image/*" hidden onChange={uploadFile} />
      <datalist id="admin-image-suggestions">
        {SUGGESTIONS.map((item) => (
          <option key={item} value={item} />
        ))}
      </datalist>
    </div>
  )
}

export default ImagePicker
