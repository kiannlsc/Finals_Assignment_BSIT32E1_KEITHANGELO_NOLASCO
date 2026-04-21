import { NavLink } from 'react-router-dom'

const links = [
  { to: '/', label: 'Home', end: true },
  { to: '/about-me', label: 'About Me' },
  { to: '/contact-me', label: 'Contact Me' },
]

function Navbar() {
  return (
    <header className="navbar">
      <div className="navbar-inner">
        <p className="site-name">My Personal Website</p>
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
      </div>
    </header>
  )
}

export default Navbar
