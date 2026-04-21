import { NavLink } from 'react-router-dom'
import useTheme from '../context/useTheme'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-me', label: 'About Me' },
  { to: '/contact-me', label: 'Contact Me' },
]

function Navbar() {
  const { activeTheme, setActiveTheme, themes } = useTheme()
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <p className="site-name">My Personal Website</p>
        <div className="navbar-controls">
          <nav className="nav-links" aria-label="Primary navigation">
            {links.map(({ to, label, end }) => (
              <NavLink
                key={to}
                to={to}
                end={end}
                className={({ isActive }) =>
                  `nav-link${isActive ? ' nav-link-active' : ''}`
                }
              >
                {label}
              </NavLink>
            ))}
          </nav>
          <div className="theme-switcher" role="group" aria-label="Theme selector">
            {themes.map((theme) => (
              <button
                key={theme.id}
                type="button"
                className={`theme-chip${activeTheme === theme.id ? ' theme-chip-active' : ''}`}
                onClick={() => setActiveTheme(theme.id)}
              >
                {theme.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </header>
  )
}

export default Navbar
