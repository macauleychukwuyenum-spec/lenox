import { ArrowRight, Building2, Headset, House, MapPin, MessageCircle, ShieldCheck, UsersRound } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Hero } from '../components/Hero'
import { CategoryShowcase } from '../components/CategoryShowcase'
import { PropertyCard } from '../components/PropertyCard'
import { Button } from '../components/Button'
import { properties } from '../data/properties'
import { whatsappUrl } from '../utils/contact'

const features = [
  { icon: ShieldCheck, title: 'Trusted Service', text: 'A straightforward, approachable way to discuss your property needs.' },
  { icon: House, title: 'Property Opportunities', text: 'Explore land, homes for sale and rental options in one place.' },
  { icon: UsersRound, title: 'Professional Assistance', text: 'Get help understanding your options and planning your next move.' },
  { icon: Headset, title: 'Customer Support', text: 'Reach our team directly for questions and property enquiries.' },
]

export function Home() {
  const visible = properties.filter(property => property.featured)
  return <main>
    <Hero />
    <CategoryShowcase />
    <section className="section featured-section" id="featured">
      <div className="container">
        <div className="section-heading">
          <div className="section-intro">
            <h2>Explore Our Featured Properties</h2>
            <p>Browse fictional examples of property opportunities around Kwale.</p>
          </div>
          <Link className="card-link" to="/properties">View all properties <ArrowRight size={16} /></Link>
        </div>
        <div className="property-grid">{visible.map(property => <PropertyCard key={property.id} property={property} />)}</div>
        <p className="demo-disclaimer">Demo listings, addresses and prices are fictional. Photographs are illustrative.</p>
      </div>
    </section>
    <section className="section coming-section"><div className="container">
      <div className="coming-panel">
        <div className="coming-art" aria-hidden="true"><Building2 size={88} strokeWidth={1} /></div>
        <div className="coming-copy"><div className="eyebrow"><span /> THE LENOX PORTFOLIO</div>
          <h2>More Properties Coming Soon</h2>
          <p>We are continuously expanding our property portfolio. Check back soon for more opportunities from Lenox Properties.</p>
          <Link className="button button-primary" to="/properties">Browse Available Properties <ArrowRight size={18} /></Link>
        </div>
      </div>
    </div></section>
    <section className="section why-section" id="about"><div className="container">
      <div className="section-intro"><div className="eyebrow"><span /> ABOUT LENOX</div>
        <h2>Why Choose Lenox Properties?</h2>
        <p>Based in Kwale, Delta State, we help you explore your next real estate opportunity.</p>
      </div>
      <div className="feature-grid">{features.map(({ icon: Icon, title, text }) => <article className="feature-card" key={title}>
        <div className="feature-icon"><Icon size={23} strokeWidth={1.7} /></div><h3>{title}</h3><p>{text}</p>
      </article>)}</div>
    </div></section>
    <section className="services-strip" id="services"><div className="container services-inner">
      <div><div className="eyebrow"><span /> OUR SERVICES</div><h2>Property enquiries, made simple.</h2></div>
      <p>Talk to our team about land sales, home purchases and rentals in Kwale.</p>
    </div></section>
    <section className="section contact-section" id="contact"><div className="container">
      <div className="contact-panel">
        <div className="contact-icon"><MapPin size={24} /></div>
        <h2>Ready to Find Your Next Property?</h2>
        <p>Let Lenox Properties help you explore property opportunities in Kwale and beyond.</p>
        <div className="contact-actions"><Button variant="light" href="tel:+2348067320829">Contact Us</Button>
          <Button variant="outline" href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={18} /> WhatsApp Us</Button></div>
      </div>
    </div></section>
  </main>
}
