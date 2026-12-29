import { useRef } from 'react'
import { ArrowUpRight, MapPin, X } from 'lucide-react'
import { categoryTitle, formatPrice, listingCategory, priceSuffix, type Property } from '../data/properties'
import { whatsappUrl } from '../utils/contact'
import { PropertyImage } from './PropertyImage'
import { Button } from './Button'
import { PropertySpecifications } from './PropertySpecifications'

export function PropertyCard({ property }: { property: Property }) {
  const dialog = useRef<HTMLDialogElement>(null)
  return <article className="property-card">
    <div className="card-media">
      <PropertyImage src={property.images[0]} alt={`Illustrative photograph for ${property.title}`} />
      <span className="property-tag">{categoryTitle(listingCategory(property))}</span>
    </div>
    <div className="card-content">
      <p className="demo-label">{property.isDemo ? 'Fictional demo listing' : 'Property listing'}</p>
      <h3>{property.title}</h3>
      <p className="property-location"><MapPin size={15} /> {property.location}</p>
      <div className="property-price">{formatPrice(property.price)} <small>{priceSuffix(property)}</small></div>
      <PropertySpecifications property={property} />
      <p className="availability-label"><span /> {property.isDemo ? 'Demo status' : 'Status'} · {property.availability === 'available' ? 'Available' : 'Coming soon'}</p>
      <p className="property-description">{property.description}</p>
      <button className="details-button" onClick={() => dialog.current?.showModal()}>View Details <ArrowUpRight size={16} /></button>
    </div>
    <dialog ref={dialog} className="details-dialog" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
      <div className="details-inner">
        <button className="icon-button dialog-close" aria-label="Close property details" onClick={() => dialog.current?.close()}><X size={20} /></button>
        <PropertyImage src={property.images[0]} alt={`Illustrative photograph for ${property.title}`} />
        <div className="details-body">
          <p className="demo-label">{property.isDemo ? 'Fictional demo listing · Illustrative details' : categoryTitle(listingCategory(property))}</p>
          <h2>{property.title}</h2>
          <p className="property-location"><MapPin size={16} /> {property.address}</p>
          <div className="property-price">{formatPrice(property.price)} <small>{priceSuffix(property)}</small></div>
          <PropertySpecifications property={property} />
          <p className="property-description">{property.description}</p>
          {property.isDemo && <p className="details-note">This example is for demonstration only. Contact LENOX to ask about actual availability.</p>}
          <Button href={whatsappUrl()} target="_blank" rel="noreferrer">Enquire on WhatsApp <ArrowUpRight size={16} /></Button>
        </div>
      </div>
    </dialog>
  </article>
}
