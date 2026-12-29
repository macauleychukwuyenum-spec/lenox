import React from 'react'
import ReactDOM from 'react-dom/client'
import { BrowserRouter, Link, Route, Routes } from 'react-router-dom'
import { Navigation } from './components/Navigation'
import { Footer } from './components/Footer'
import { Home } from './pages/Home'
import { PropertyListings } from './pages/PropertyListings'
import { useSectionScroll } from './hooks/useSectionScroll'
import './styles/site.css'
import './styles/listings.css'

function App() {
  useSectionScroll()
  return <><a className="skip-link" href="#main-content">Skip to content</a><Navigation /><div id="main-content">
    <Routes>
      <Route path="/" element={<Home />} />
      <Route path="/properties" element={<PropertyListings category="all" />} />
      <Route path="/properties/lands-for-sale" element={<PropertyListings category="land" />} />
      <Route path="/properties/houses-for-sale" element={<PropertyListings category="sale" />} />
      <Route path="/properties/houses-for-rent" element={<PropertyListings category="rent" />} />
      <Route path="*" element={<main className="container section"><h1>Page not found</h1><Link className="card-link" to="/properties">Explore properties</Link></main>} />
    </Routes>
  </div><Footer /></>
}

ReactDOM.createRoot(document.getElementById('root')!).render(<React.StrictMode><BrowserRouter><App /></BrowserRouter></React.StrictMode>)
