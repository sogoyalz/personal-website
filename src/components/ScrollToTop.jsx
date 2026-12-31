import { useEffect } from 'react'
import { useLocation } from 'react-router-dom'
import { jumpTo } from '../lib/smoothScroll'

// Resets scroll position to the top whenever the route changes.
export default function ScrollToTop() {
  const { pathname } = useLocation()

  useEffect(() => {
    jumpTo(0)
  }, [pathname])

  return null
}
