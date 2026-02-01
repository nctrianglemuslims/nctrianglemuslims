import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'

export function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    // Scroll to top when the route changes
    window.scrollTo(0, 0)
  }, [pathname])

  // This component doesn't render anything
  return null
}
