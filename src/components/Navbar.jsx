import { useEffect, useRef, useState } from 'react'
import { NavLink, Link } from 'react-router-dom'
import { motion, useScroll } from 'framer-motion'
import { navLinks } from '../data/content'
import { lockScroll, unlockScroll } from '../lib/smoothScroll'
import ThemeToggle from './ThemeToggle'

export default function Navbar() {
  const [open, setOpen] = useState(false)
  const [hidden, setHidden] = useState(false)
  const [scrolled, setScrolled] = useState(false)
  const { scrollYProgress } = useScroll()
  const menuButtonRef = useRef(null)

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

  // Step aside while reading down the page; return on the way back up.
  useEffect(() => {
    let last = window.scrollY
    const onScroll = () => {
      const y = window.scrollY
      setScrolled(y > 40)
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
        className={`fixed inset-x-0 top-0 z-50 border-b transition duration-500 focus-within:translate-y-0 ${scrolled && !open ? 'border-line bg-surface/90 backdrop-blur-md' : 'border-transparent'} ${hidden && !open ? '-translate-y-full' : ''}`}
      >
        <nav aria-label="Primary" className="wrap flex h-[72px] items-center justify-between">
          <Link to="/" onClick={() => setOpen(false)} className="label-micro py-3 !text-inherit">
            Sourav Goyal
          </Link>
          <ul className="flex items-center gap-8 max-lg:hidden">
            {navLinks.map((link) => (
              <li key={link.to}>
                <NavLink
                  to={`/${link.to}`}
                  className={({ isActive }) => `label-micro border-b py-1.5 !text-inherit transition-opacity hover:opacity-100 ${isActive ? 'border-current' : 'border-transparent opacity-70'}`}
                >
                  {link.label}
                </NavLink>
              </li>
            ))}
          </ul>
          <div className="flex items-center gap-2">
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

      <motion.div aria-hidden="true" style={{ scaleX: scrollYProgress }} className="fixed inset-x-0 top-0 z-[60] h-0.5 origin-left bg-accent" />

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
