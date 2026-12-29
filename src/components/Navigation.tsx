import { useEffect, useRef, useState } from 'react'
import { ChevronDown, Menu, Search, X } from 'lucide-react'
import { Link, useLocation, useNavigate } from 'react-router-dom'
import { Brand } from './Brand'
import { categories } from '../data/properties'

const options = [{ title: 'All Properties', path: '/properties' }, ...categories]

export function Navigation() {
  const [dropdown, setDropdown] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [search, setSearch] = useState('')
  const dialog = useRef<HTMLDialogElement>(null)
  const nav = useRef<HTMLElement>(null)
  const navigate = useNavigate()
  const { hash, pathname } = useLocation()
  const [scrolled, setScrolled] = useState(() => window.scrollY > 40)
  useEffect(() => {
    const update = () => setScrolled(window.scrollY > 40)
    update()
    window.addEventListener('scroll', update, { passive: true })
    return () => window.removeEventListener('scroll', update)
  }, [])
  const active = pathname.startsWith('/properties') ? 'properties' : hash === '#about' ? 'about' : hash === '#services' ? 'services' : hash === '#contact' ? 'contact' : hash === '#properties' || hash === '#featured' ? 'properties' : 'home'
  const linkClass = (name: string) => `nav-link ${active === name ? 'is-active' : ''}`
  const close = () => { setDropdown(false); setMobile(false) }
  useEffect(() => {
    const outside = (e: MouseEvent) => { if (!nav.current?.contains(e.target as Node)) setDropdown(false) }
    const escape = (e: KeyboardEvent) => { if (e.key === 'Escape') { setDropdown(false); setMobile(false) } }
    document.addEventListener('click', outside)
    document.addEventListener('keydown', escape)
    return () => { document.removeEventListener('click', outside); document.removeEventListener('keydown', escape) }
  }, [])
  const select = (path: string) => {
    close(); dialog.current?.close(); setSearch('')
    navigate(path)
  }
  const openSearch = () => { close(); setSearch(''); dialog.current?.showModal() }
  return <>
    <header className={`site-header ${pathname === '/' ? 'home-header' : ''} ${scrolled ? 'is-scrolled' : ''}`}>
      <div className="nav-inner">
        <Link to="/" onClick={close} className="brand-link" aria-label="LENOX Properties home"><Brand /></Link>
        <nav ref={nav} className={`main-nav ${mobile ? 'is-open' : ''}`} aria-label="Main navigation">
          <Link className={linkClass('home')} to="/" onClick={close}>Home</Link>
          <div className="dropdown-wrap">
            <button className={linkClass('properties')} aria-expanded={dropdown} onClick={() => setDropdown(!dropdown)}>Properties <ChevronDown size={15} /></button>
            {dropdown && <div className="dropdown-menu">{options.map(({ title, path }) => <Link key={path} to={path} onClick={close}>{title}</Link>)}</div>}
          </div>
          <Link className={linkClass('about')} to="/#about" onClick={close}>About</Link>
          <Link className={linkClass('services')} to="/#services" onClick={close}>Services</Link>
          <Link className={linkClass('contact')} to="/#contact" onClick={close}>Contact</Link>
        </nav>
        <div className="nav-actions">
          <button className="icon-button search-button" onClick={openSearch} aria-label="Search properties"><Search size={21} /></button>
          <button className="icon-button menu-button" aria-label={mobile ? 'Close menu' : 'Open menu'} aria-expanded={mobile} onClick={() => setMobile(!mobile)}>{mobile ? <X /> : <Menu />}</button>
        </div>
      </div>
    </header>
    <dialog ref={dialog} className="search-dialog" onClick={e => { if (e.target === e.currentTarget) dialog.current?.close() }}>
      <div className="dialog-header"><h2>Search properties</h2><button className="icon-button" onClick={() => dialog.current?.close()} aria-label="Close search"><X size={20} /></button></div>
      <form onSubmit={event => { event.preventDefault(); select(`/properties${search.trim() ? `?query=${encodeURIComponent(search.trim())}` : ''}`) }}>
        <input autoFocus value={search} onChange={e => setSearch(e.target.value)} placeholder="Search name, location or keywords…" aria-label="Search properties" />
        <button className="button button-primary search-submit" type="submit">Search Properties</button>
      </form>
      <div className="search-results">{categories.map(p => <button key={p.id} onClick={() => select(p.path)}>{p.title}<span>View →</span></button>)}</div>
    </dialog>
  </>
}
