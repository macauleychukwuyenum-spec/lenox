import { ArrowUpRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { categories } from '../data/properties'
import { PropertyImage } from './PropertyImage'

export function CategoryShowcase() {
  return <section className="section category-section" id="properties">
    <div className="container">
      <div className="section-intro"><div className="eyebrow"><span /> PROPERTY CATEGORIES</div>
        <h2>Explore Properties</h2><p>Find the right kind of property for your next move.</p>
      </div>
      <div className="category-grid">{categories.map((category, index) => <article className="category-card" key={category.id}>
        <PropertyImage src={category.image} alt={`${category.title} category photograph`} />
        <div className="category-content"><span className="category-number">0{index + 1}</span><h3>{category.title}</h3>
          <p>{category.description}</p>
          <Link className="card-link" to={category.path}>Explore Properties <ArrowUpRight size={16} /></Link>
        </div>
      </article>)}</div>
    </div>
  </section>
}
