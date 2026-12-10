import { useState } from 'react'

/**
 * Renders an image sharply without upscaling low-resolution photos or cropping portrait photos.
 */
function ShowcaseImage({
  src,
  alt,
  className = '',
  containerClass = 'aspect-[4/3]',
  compactMaxWidth = 'max-w-[300px]',
  hoverZoom = false,
  children,
}) {
  const [meta, setMeta] = useState({ src: '', mode: 'cover' })
  const mode = meta.src === src ? meta.mode : 'cover'

  const handleLoad = (event) => {
    const { naturalWidth, naturalHeight } = event.currentTarget
    if (!naturalWidth || !naturalHeight) return

    if (naturalWidth < 550) {
      setMeta({ src, mode: 'compact' })
    } else if (naturalHeight > naturalWidth) {
      setMeta({ src, mode: 'contain' })
    } else {
      setMeta({ src, mode: 'cover' })
    }
  }

  const zoomClass = hoverZoom ? 'transition duration-500 group-hover:scale-105' : ''

  return (
    <div
      className={`relative flex ${containerClass} w-full items-center justify-center overflow-hidden bg-gradient-to-br from-section via-white to-navy/5 ${className}`}
    >
      {mode === 'compact' ? (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(249,138,4,0.08),transparent_70%)] p-5">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={handleLoad}
            className={`max-h-full ${compactMaxWidth} rounded-xl border border-navy/10 bg-white object-contain p-2 shadow-sm ${zoomClass}`}
          />
        </div>
      ) : mode === 'contain' ? (
        <div className="flex h-full w-full items-center justify-center bg-[radial-gradient(circle_at_center,rgba(1,38,129,0.06),transparent_75%)] p-3">
          <img
            src={src}
            alt={alt}
            loading="lazy"
            onLoad={handleLoad}
            className={`h-full w-full rounded-lg object-contain ${zoomClass}`}
          />
        </div>
      ) : (
        <img
          src={src}
          alt={alt}
          loading="lazy"
          onLoad={handleLoad}
          className={`h-full w-full object-cover ${zoomClass}`}
        />
      )}
      {children}
    </div>
  )
}

export default ShowcaseImage
