import axios from 'axios'

export const API_ORIGIN = (import.meta.env.VITE_API_URL || '').replace(/\/$/, '')

export const api = axios.create({
  baseURL: `${API_ORIGIN}/api`,
  timeout: 15000,
})

/**
 * Resolve image paths coming from the API.
 * - Absolute URLs are used as-is.
 * - /uploads/* files are served by the backend.
 * - /images/* files are served from the frontend public folder.
 */
export const resolveImage = (value) => {
  if (!value) return ''
  if (/^(https?:)?\/\//i.test(value) || value.startsWith('data:')) return value
  if (value.startsWith('/uploads')) return `${API_ORIGIN}${value}`
  return value
}

export const apiErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.'
