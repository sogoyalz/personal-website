import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { navLinks } from '../data/content'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const menuButtonRef = useRef(null)
  const percentRef = useRef(null)

  useEffect(() => {
    if (!open) return undefined
    const closeOnEscape = (event) => {
      if (event.key === 'Escape') {
        setOpen(false)
        menuButtonRef.current?.focus()
      }
    }
    lockScroll()
    window.addEventListener('keydown', closeOnEscape)
    return () => {
      unlockScroll()
      window.removeEventListener('keydown', closeOnEscape)
    }
  }, [open])

  // The links step aside while reading down the page; the name and the
  // scroll counter stay.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      const room = document.documentElement.scrollHeight - window.innerHeight
      const percent = room > 0 ? Math.min(100, Math.max(0, Math.round((y / room) * 100))) : 0
      percentRef.current.textContent = `${String(percent).padStart(3, '0')}%`
      if (Math.abs(y - last) < 6) return
      setHidden(y > last && y > 160)
      last = y
    }
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  return (
    <>
      <header
        // Difference blending keeps the bar readable over dark and paper sections.
        className="pointer-events-none fixed inset-x-0 top-0 z-50 text-[#f0ede7] mix-blend-difference [&_a]:pointer-events-auto [&_button]:pointer-events-auto"
      >
        <nav aria-label="Primary" className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" onClick={() => setOpen(false)} className={`label-micro py-3 !text-inherit transition-opacity duration-500 focus-visible:opacity-100 ${hidden && !open ? 'max-lg:opacity-0' : ''}`}>
            Sourav Goyal<sup className="ml-1 text-[0.5rem]">©{String(new Date().getFullYear()).slice(2)}</sup>
          </Link>
          <ul className={`flex items-center gap-8 transition duration-500 focus-within:translate-y-0 focus-within:opacity-100 max-lg:hidden ${hidden ? '-translate-y-10 opacity-0' : ''}`}>
            {navLinks.map((link, i) => (
              <li key={link.to}>
                <NavLink
                  to={`/${link.to}`}
                  className={({ isActive }) => `label-micro border-b py-1.5 !text-inherit transition-opacity hover:opacity-100 ${isActive ? 'border-current' : 'border-transparent opacity-70'}`}
                >
                  <sup aria-hidden="true" className="mr-1 text-[0.5rem]">{String(i + 1).padStart(2, '0')}</sup>{link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
            <span ref={percentRef} aria-hidden="true" className="label-micro !text-inherit tabular-nums">000%</span>
            <ThemeToggle />
            <button
              ref={menuButtonRef}
              type="button"
              className="label-micro min-h-11 cursor-pointer !text-inherit lg:hidden"
              onClick={() => setOpen(!open)}
              aria-expanded={open}
              aria-controls="mobile-navigation"
            >
              {open ? 'Close' : 'Menu'}
            </button>
          </div>
        </nav>
      </header>

      {open && (
        <div id="mobile-navigation" data-lenis-prevent className="fixed inset-0 z-40 flex items-center overflow-y-auto bg-surface pt-[72px] lg:hidden">
          <ul className="wrap py-6">
            {navLinks.map((link) => (
              <li key={link.to} className="border-b border-line">
                <NavLink to={`/${link.to}`} onClick={() => setOpen(false)} className={({ isActive }) => `display block py-4 text-[2.3rem] !leading-none ${isActive ? '!text-accent' : ''}`}>
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
        </div>
      )}
    </>
  )
}
