import { Bath, BedDouble, LandPlot, Building2 } from 'lucide-react'
import type { Property } from '../data/properties'

export function PropertySpecifications({ property }: { property: Property }) {
  const spec = property.specifications
  return <div className="property-specs">
    {property.category === 'land' && spec.landSizeSqm != null && <span><LandPlot size={16} /> {spec.landSizeSqm} m²</span>}
    {property.category === 'house' && <>
      {spec.bedrooms != null && <span><BedDouble size={16} /> {spec.bedrooms} {spec.bedrooms === 1 ? 'bed' : 'beds'}</span>}
      {spec.bathrooms != null && <span><Bath size={16} /> {spec.bathrooms} {spec.bathrooms === 1 ? 'bath' : 'baths'}</span>}
      <span><Building2 size={16} /> {spec.type}</span>
    </>}
  </div>
}
