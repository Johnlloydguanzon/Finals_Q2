import { NavLink } from 'react-router-dom'
import { useTheme } from '../context/ThemeContext'

export default function Navbar() {
  const { theme, setTheme } = useTheme()

  return (
    <nav className="navbar">
      <NavLink to="/" className="navbar-brand">📝 TodoApp</NavLink>
      <div className="navbar-links">
        <NavLink to="/" end>Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <select
          className="theme-select"
          value={theme}
          onChange={e => setTheme(e.target.value as 'light' | 'dark' | 'ocean')}
          aria-label="Select theme"
        >
          <option value="light">☀️ Light</option>
          <option value="dark">🌙 Dark</option>
          <option value="ocean">🌊 Ocean</option>
        </select>
      </div>
    </nav>
  )
}
