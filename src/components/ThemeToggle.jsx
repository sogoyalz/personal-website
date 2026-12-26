import { FiMoon, FiSun } from 'react-icons/fi'
import { useTheme } from '../context/ThemeContext'

export default function ThemeToggle() {
  const { theme, toggle } = useTheme()

  return (
    <button type="button" onClick={toggle} aria-label="Toggle dark mode" className="grid h-11 w-11 cursor-pointer place-items-center rounded-full transition-opacity hover:opacity-60">
      {theme === 'dark' ? <FiSun size={16} /> : <FiMoon size={16} />}
    </button>
  )
}
