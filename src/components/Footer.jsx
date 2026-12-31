import { Link } from 'react-router-dom'
import { navLinks } from '../data/content'
import { glideTo } from '../lib/smoothScroll'
import RiseText from './ui/RiseText'

export default function Footer() {
  return (
    <footer className="relative z-[1] border-t border-line">
      <div className="wrap flex flex-wrap items-center justify-between gap-x-10 gap-y-4 py-7">
        <p className="label-micro">© {new Date().getFullYear()} Sourav Goyal</p>
        <ul className="flex flex-wrap gap-x-6">
          {navLinks.map((link) => (
            <li key={link.to}><Link to={`/${link.to}`} className="label-micro inline-block py-2 hover:!text-fg">{link.label}</Link></li>
          ))}
        </ul>
        <button type="button" onClick={() => glideTo(0)} className="label-micro cursor-pointer py-2 hover:!text-fg">Back to top ↑</button>
      </div>
      <p aria-hidden="true" className="display overflow-hidden whitespace-nowrap pb-[2vw] text-center text-[clamp(1.5rem,10vw,10rem)] !leading-[0.95]">
        <RiseText>Sourav Goyal</RiseText>
      </p>
    </footer>
  )
}
