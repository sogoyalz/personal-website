import { Link } from 'react-router-dom'
import { navLinks } from '../data/content'

export default function Footer() {
  const toTop = () => {
    const smooth = !window.matchMedia('(prefers-reduced-motion: reduce)').matches
    window.scrollTo({ top: 0, behavior: smooth ? 'smooth' : 'auto' })
  }

  return (
    <footer className="relative z-[1] border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-7">
        <p className="label-micro">© {new Date().getFullYear()} Sourav Goyal</p>
        <ul className="flex flex-wrap gap-x-6">
          {navLinks.map((link) => (
            <li key={link.to}><Link to={`/${link.to}`} className="label-micro inline-block py-2 hover:!text-fg">{link.label}</Link></li>
          ))}
        </ul>
        <button type="button" onClick={toTop} className="label-micro cursor-pointer py-2 hover:!text-fg">Back to top ↑</button>
      </div>
    </footer>
  )
}
