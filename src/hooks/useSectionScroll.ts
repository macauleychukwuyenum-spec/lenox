import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function useSectionScroll() {
  const { hash, pathname } = useLocation()
  useEffect(() => {
    const frame = requestAnimationFrame(() => {
      if (hash) document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
      else window.scrollTo({ top: 0, behavior: 'smooth' })
    })
    return () => cancelAnimationFrame(frame)
  }, [hash, pathname])
}
