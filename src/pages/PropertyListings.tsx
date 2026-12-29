import { useEffect, useRef, useState, type FormEvent } from 'react'
import { ArrowRight, Building2, ChevronRight, MessageCircle, Search, SearchX } from 'lucide-react'
import { Link, useSearchParams } from 'react-router-dom'
import { PropertyCard } from '../components/PropertyCard'
import { PropertyFilterPanel } from '../components/PropertyFilterPanel'
import { properties, type ListingCategory } from '../data/properties'
import { filterProperties, readFilters, type PropertyFilters } from '../utils/propertyFilters'
import { whatsappUrl } from '../utils/contact'

const copy = {
  all: { title: 'All Properties', description: 'Explore land and residential opportunities around Kwale.' },
  land: { title: 'Land Opportunities', description: 'Explore available land opportunities in Kwale and surrounding areas.' },
  sale: { title: 'Houses for Sale', description: 'Discover residential properties available for purchase.' },
  rent: { title: 'Houses for Rent', description: 'Explore residential properties available for rent.' },
}

export function PropertyListings({ category }: { category: ListingCategory | 'all' }) {
  const [params, setParams] = useSearchParams()
  const filters = readFilters(params)
  const pendingParams = useRef(new URLSearchParams(params))
  const [draft, setDraft] = useState(filters.query)
  const { title, description } = copy[category]
  useEffect(() => { setDraft(filters.query) }, [filters.query])
  useEffect(() => { pendingParams.current = new URLSearchParams(params) }, [params])
  useEffect(() => {
    const previous = document.title
    document.title = `${title} | LENOX Properties`
    return () => { document.title = previous }
  }, [title])
  const apply = (key: keyof PropertyFilters, value: string) => {
    const updated = new URLSearchParams(pendingParams.current)
    if (value) updated.set(key, value)
    else updated.delete(key)
    if (key === 'category') ['type', 'bedrooms', 'bathrooms'].forEach(field => updated.delete(field))
    if (key === 'type' && value === 'Land') ['bedrooms', 'bathrooms'].forEach(field => updated.delete(field))
    pendingParams.current = updated
    setParams(updated, { replace: true, preventScrollReset: true })
  }
  const reset = () => {
    setDraft('')
    pendingParams.current = new URLSearchParams()
    setParams(new URLSearchParams(), { replace: true, preventScrollReset: true })
  }
  const search = (event: FormEvent) => { event.preventDefault(); apply('query', draft.trim()) }
  const results = filterProperties(properties, category, filters)
  return <main className="listing-page">
    <section className="listing-hero"><div className="container">
      <div className="breadcrumbs"><Link to="/">Home</Link><ChevronRight size={14} /><Link to="/properties">Properties</Link>{category !== 'all' && <><ChevronRight size={14} /><span>{title}</span></>}</div>
      <div className="eyebrow"><span /> PROPERTY COLLECTION</div>
      <h1>{title}</h1><p>{description}</p>
    </div></section>
    <div className="container listing-content">
      <form className="listing-search" onSubmit={search} role="search">
        <label className="search-input"><Search size={20} /><input value={draft} onChange={e => setDraft(e.target.value)} placeholder="Search name, location or keywords" aria-label="Search properties" /></label>
        <button className="button button-primary" type="submit">Search</button>
        {(draft || filters.query) && <button className="clear-search" type="button" onClick={() => { setDraft(''); apply('query', '') }}>Clear Search</button>}
      </form>
      <PropertyFilterPanel page={category} filters={filters} onChange={apply} onReset={reset} />
      <div className="results-heading"><div><h2>Property Results</h2><p aria-live="polite">{results.length} {results.length === 1 ? 'property' : 'properties'} found</p></div>
        {category !== 'all' && <Link className="card-link" to="/properties">All Properties <ArrowRight size={16} /></Link>}
      </div>
      <p className="listing-disclaimer">Demonstration listings only. Addresses, prices and availability are fictional. Photos are illustrative.</p>
      {results.length ? <div className="listing-grid">{results.map(property => <PropertyCard key={property.id} property={property} />)}</div>
        : <div className="empty-state"><SearchX size={34} /><h3>No properties found.</h3><p>Try adjusting your search or filters to explore other available opportunities.</p><button className="button button-primary" onClick={reset}>Clear Filters</button></div>}
      <section className="listing-coming"><div className="feature-icon"><Building2 size={24} /></div><div><h2>More Properties Coming Soon</h2>
        <p>We are continuously expanding our property portfolio. Stay connected with Lenox Properties for more land and residential opportunities.</p></div>
        <a className="button button-primary" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp Enquiry</a>
      </section>
    </div>
  </main>
}
