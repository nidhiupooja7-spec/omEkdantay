import { useEffect, useState } from 'react'

import { getIcon } from '../data/icons'
import { api, resolveImage } from '../services/api'

const normalizeItem = (item) => {
  if (!item) return item

  const normalized = {
    ...item,
    image: resolveImage(item.image),
  }

  if (item.iconName) normalized.icon = getIcon(item.iconName)

  return normalized
}

/**
 * Load a public collection from the API and fall back to bundled data
 * when the backend is not reachable.
 */
export function useContentList(path, fallback = []) {
  const [items, setItems] = useState(fallback)
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    let active = true

    api
      .get(path)
      .then(({ data }) => {
        if (active && Array.isArray(data)) setItems(data.map(normalizeItem))
      })
      .catch(() => {
        // Backend unavailable - keep the static content.
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [path])

  return { items, loading }
}

export function useContentItem(path, slug, fallback) {
  const [item, setItem] = useState(fallback)
  const [loading, setLoading] = useState(Boolean(slug))

  useEffect(() => {
    if (!slug) return undefined

    let active = true
    setLoading(true)

    api
      .get(`${path}/${slug}`)
      .then(({ data }) => {
        if (active && data) setItem(normalizeItem(data))
      })
      .catch((error) => {
        // Only treat a real backend 404 as "not found".
        // If API is unavailable/misconfigured (common on static hosting without backend),
        // keep fallback content so detail pages still work.
        const isApiNotFound =
          error?.response?.status === 404 &&
          typeof error?.response?.data?.message === 'string'

        if (active && isApiNotFound) setItem(null)
      })
      .finally(() => {
        if (active) setLoading(false)
      })

    return () => {
      active = false
    }
  }, [path, slug])

  return { item, loading }
}

export function useContactSettings(fallback) {
  const [settings, setSettings] = useState(fallback)

  useEffect(() => {
    let active = true

    api
      .get('/settings')
      .then(({ data }) => {
        if (active && data) {
          setSettings({
            ...fallback,
            ...data,
            phones: Array.isArray(data.phones) && data.phones.length ? data.phones : fallback.phones,
            emails: Array.isArray(data.emails) && data.emails.length ? data.emails : fallback.emails,
          })
        }
      })
      .catch(() => {
        // Keep static contact details.
      })

    return () => {
      active = false
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  return settings
}
