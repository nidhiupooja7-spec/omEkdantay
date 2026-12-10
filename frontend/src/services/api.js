import axios from 'axios'

export const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')
export const BASE_PREFIX = (import.meta.env.BASE_URL || '/').replace(/\/+$/, '')

const assetModules = import.meta.glob('../assets/images/*', {
  eager: true,
  import: 'default',
})

const BUNDLED_IMAGES = Object.fromEntries(
  Object.entries(assetModules).map(([filePath, url]) => [filePath.split('/').pop(), url]),
)

export const api = axios.create({
  baseURL: `${API_ORIGIN}/api`,
  timeout: 15000,
})

/**
 * Resolve image paths coming from the API or public folder.
 * - Absolute URLs are used as-is.
 * - /uploads/* files are served by the backend.
 * - /images/* files resolve to bundled assets in src/assets/images (with Vite base URL)
 *   or fall back to the public folder prefixed with BASE_URL.
 * - Other root-relative paths (e.g. /image.png) are prefixed with BASE_URL.
 */
export const resolveImage = (value) => {
  if (!value) return ''
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:') || value.startsWith('blob:')) {
    return value
  }
  if (value.startsWith('/uploads')) return `${API_ORIGIN}${value}`

  if (value.startsWith('/images/')) {
    const fileName = value.slice('/images/'.length)
    if (BUNDLED_IMAGES[fileName]) return BUNDLED_IMAGES[fileName]
  }

  if (value.startsWith('/')) {
    if (BASE_PREFIX && !value.startsWith(`${BASE_PREFIX}/`)) {
      return `${BASE_PREFIX}${value}`
    }
    return value
  }

  return value
}

export const apiErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.'
