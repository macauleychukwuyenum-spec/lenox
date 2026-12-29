import { MapPin, MessageCircle, Phone } from 'lucide-react'
import { Link } from 'react-router-dom'
import { Brand } from './Brand'
import { categories } from '../data/properties'
import { whatsappUrl } from '../utils/contact'

export function Footer() {
  return <footer className="footer">
    <div className="container footer-inner">
      <div className="footer-about"><Link to="/" className="footer-brand"><Brand /></Link>
        <p>LENOX Properties helps people explore land, homes for sale and rental opportunities in Kwale and beyond.</p>
        <strong className="footer-slogan">BUY • SELL • RENT</strong>
      </div>
      <div className="footer-column"><h2>Quick Links</h2>
        <Link to="/">Home</Link><Link to="/properties">Properties</Link><Link to="/#about">About</Link>
        <Link to="/#services">Services</Link><Link to="/#contact">Contact</Link>
      </div>
      <div className="footer-column"><h2>Property Categories</h2>
        {categories.map(category => <Link key={category.id} to={category.path}>{category.title}</Link>)}
      </div>
      <div className="footer-column footer-contact"><h2>Contact Information</h2>
        <a href="tel:+2348067320829"><Phone size={16} /> +234 806 732 0829</a>
        <span><MapPin size={16} /> Kwale, Delta State, Nigeria</span>
        <a href={whatsappUrl()} target="_blank" rel="noreferrer"><MessageCircle size={16} /> WhatsApp LENOX</a>
      </div>
    </div>
    <div className="container footer-bottom">© {new Date().getFullYear()} LENOX Properties. All rights reserved.</div>
  </footer>
}
