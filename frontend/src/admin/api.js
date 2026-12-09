import { api } from '../services/api'
import { TOKEN_KEY } from './constants'

api.interceptors.request.use((config) => {
  const token = localStorage.getItem(TOKEN_KEY)
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }
  return config
})

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const url = String(error?.config?.url || '')
    const isLogin = url.includes('/auth/login')

    if (error?.response?.status === 401 && !isLogin) {
      localStorage.removeItem(TOKEN_KEY)
      window.dispatchEvent(new Event('omek:unauthorized'))
    }

    return Promise.reject(error)
  },
)

export const getErrorMessage = (error) =>
  error?.response?.data?.message || error?.message || 'Something went wrong. Please try again.'

export { api }
