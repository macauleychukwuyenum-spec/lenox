import { useState } from 'react'
import { Building2 } from 'lucide-react'

export function PropertyImage({ src, alt }: { src?: string; alt: string }) {
  const [failed, setFailed] = useState(false)
  const [loaded, setLoaded] = useState(false)
  return <div className="property-image">
    {src && !failed ? <>
      {!loaded && <div className="image-loading" aria-hidden="true" />}
      <img src={src} alt={alt} loading="lazy" onLoad={() => setLoaded(true)} onError={() => setFailed(true)} />
    </> : <div className="image-placeholder"><Building2 size={34} strokeWidth={1.4} /><span>LENOX Properties</span></div>}
  </div>
}
