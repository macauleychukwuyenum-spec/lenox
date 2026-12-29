import { useState } from 'react'
import { ChevronDown, SlidersHorizontal } from 'lucide-react'
import { properties, type ListingCategory } from '../data/properties'
import type { PropertyFilters } from '../utils/propertyFilters'

type Props = {
  page: ListingCategory | 'all'
  filters: PropertyFilters
  onChange: (key: keyof PropertyFilters, value: string) => void
  onReset: () => void
}

export function PropertyFilterPanel({ page, filters, onChange, onReset }: Props) {
  const [open, setOpen] = useState(false)
  const update = (key: keyof PropertyFilters, value: string) => {
    onChange(key, value)
  }
  const showRooms = page !== 'land' && filters.category !== 'land' && filters.type !== 'Land'
  const types = page === 'land' || filters.category === 'land' ? ['Land'] : filters.category === 'house' || page === 'sale' || page === 'rent' ? ['Residential', 'Commercial'] : ['Residential', 'Commercial', 'Land']
  const select = (label: string, key: keyof PropertyFilters, values: { value: string; label: string }[]) =>
    <label className="filter-field">{label}<select value={filters[key]} onChange={event => update(key, event.target.value)}>
      <option value="">Any {label.toLowerCase()}</option>
      {values.map(item => <option key={item.value} value={item.value}>{item.label}</option>)}
    </select></label>
  const options = (values: string[]) => values.map(value => ({ value, label: value }))
  return <aside className="filter-panel">
    <button className="filter-toggle" aria-expanded={open} onClick={() => setOpen(!open)}>
      <span><SlidersHorizontal size={19} /> Filters</span><ChevronDown size={18} />
    </button>
    <div className={`filter-panel-content ${open ? 'is-open' : ''}`}>
      <div className="filter-title"><h2><SlidersHorizontal size={19} /> Filters</h2><button onClick={onReset}>Reset Filters</button></div>
      <div className="filter-fields">
        {page === 'all' && select('Property Category', 'category', [{ value: 'land', label: 'Land' }, { value: 'house', label: 'House' }])}
        <fieldset className="price-fields"><legend>Price range (₦)</legend>
          <label className="filter-field">Minimum<input type="number" min="0" placeholder="No minimum" value={filters.min} onChange={e => update('min', e.target.value)} /></label>
          <label className="filter-field">Maximum<input type="number" min="0" placeholder="No maximum" value={filters.max} onChange={e => update('max', e.target.value)} /></label>
        </fieldset>
        {select('Location', 'location', options([...new Set(properties.map(property => property.location))].sort()))}
        {showRooms && select('Bedrooms', 'bedrooms', options(['1', '2', '3', '4', '5+']))}
        {showRooms && select('Bathrooms', 'bathrooms', options(['1', '2', '3', '4+']))}
        {types.length > 1 && select('Property Type', 'type', options(types))}
      </div>
    </div>
  </aside>
}
