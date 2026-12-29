import type { ListingCategory, Property } from '../data/properties'

export interface PropertyFilters {
  query: string
  category: string
  min: string
  max: string
  location: string
  bedrooms: string
  bathrooms: string
  type: string
}

export const emptyFilters: PropertyFilters = {
  query: '', category: '', min: '', max: '', location: '', bedrooms: '', bathrooms: '', type: '',
}

export function readFilters(params: URLSearchParams): PropertyFilters {
  return Object.fromEntries(Object.keys(emptyFilters).map(key => [key, params.get(key) ?? ''])) as unknown as PropertyFilters
}

function matchesCount(value: number | undefined, filter: string) {
  if (!filter) return true
  if (value == null) return false
  return filter.endsWith('+') ? value >= Number(filter.slice(0, -1)) : value === Number(filter)
}

export function filterProperties(properties: Property[], page: ListingCategory | 'all', filters: PropertyFilters) {
  const words = filters.query.toLowerCase().trim().split(/\s+/).filter(Boolean)
  const min = filters.min === '' ? null : Number(filters.min)
  const max = filters.max === '' ? null : Number(filters.max)
  return properties.filter(property => {
    const { specifications: spec } = property
    if (page === 'land' && property.category !== 'land') return false
    if ((page === 'sale' || page === 'rent') && (property.category !== 'house' || property.transaction !== page)) return false
    if (filters.category && property.category !== filters.category) return false
    if (min !== null && Number.isFinite(min) && property.price < min) return false
    if (max !== null && Number.isFinite(max) && property.price > max) return false
    if (filters.location && property.location !== filters.location) return false
    if (filters.type && spec.type !== filters.type) return false
    if (!matchesCount(spec.bedrooms, filters.bedrooms) || !matchesCount(spec.bathrooms, filters.bathrooms)) return false
    const categoryName = property.category === 'house' ? `houses for ${property.transaction}` : 'lands for sale'
    const searchable = [property.title, property.location, property.address, property.description, property.category, property.transaction, categoryName, spec.type].join(' ').toLowerCase()
    return words.every(word => searchable.includes(word))
  })
}
