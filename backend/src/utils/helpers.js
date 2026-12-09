export const makeSlug = (value = '') =>
  value
    .toString()
    .toLowerCase()
    .trim()
    .replace(/['"]/g, '')
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')
    .slice(0, 80)

export const uniqueSlug = async (Model, base, excludeId) => {
  const baseSlug = makeSlug(base) || 'item'
  let slug = baseSlug
  let count = 1

  // Keep suffixes short; content collections are small.
  while (await Model.exists({ slug, _id: { $ne: excludeId } })) {
    count += 1
    slug = `${baseSlug}-${count}`
  }

  return slug
}

export const asStringArray = (value) => {
  if (Array.isArray(value)) {
    return value.map((item) => String(item).trim()).filter(Boolean)
  }

  if (typeof value === 'string') {
    return value
      .split('\n')
      .map((item) => item.trim())
      .filter(Boolean)
  }

  return []
}
