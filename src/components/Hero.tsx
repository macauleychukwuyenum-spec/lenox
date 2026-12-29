import { useEffect, useRef, useState } from 'react'
import { ArrowRight } from 'lucide-react'
import { Link } from 'react-router-dom'
import { heroMedia } from '../assets/hero'

export function Hero() {
  const video = useRef<HTMLVideoElement>(null)
  const [failed, setFailed] = useState(false)
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const element = video.current
    if (!element) return
    element.muted = true
    void element.play().catch(() => {})
  }, [])

  return <section className="hero" aria-labelledby="hero-title">
    {!failed && <video
      className={`hero-video ${ready ? 'is-ready' : ''}`}
      src={heroMedia.video}
      autoPlay muted loop playsInline preload="auto"
      ref={video}
      onPlaying={() => setReady(true)}
      onEnded={event => {
        const element = event.currentTarget
        element.currentTime = 0
        void element.play().catch(() => {})
      }}
      onError={() => setFailed(true)}
      aria-hidden="true"
    />}
    <div className="hero-overlay" />
    <div className="container hero-content">
      <h1 id="hero-title">LENOX PROPERTIES</h1>
      <div className="hero-message">BUY <i>•</i> SELL <i>•</i> RENT</div>
      <p>Discover quality properties in Nigeria. Whether you're buying, selling or renting, Lenox Properties is here to help you find the right opportunity.</p>
      <div className="hero-actions">
        <Link className="button button-primary" to="/properties">Browse Properties <ArrowRight size={19} /></Link>
        <Link className="button button-outline" to="/#contact">Contact Us</Link>
      </div>
    </div>
  </section>
}

