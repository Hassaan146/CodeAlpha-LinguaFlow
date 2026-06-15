import { NavLink } from 'react-router-dom'

/**
 * Navbar — Glassmorphism navigation bar with active route indicator.
 */
function Navbar() {
  return (
    <nav className="navbar" id="main-navbar">
      <NavLink to="/" className="navbar-brand">
        LinguaFlow
      </NavLink>
      <ul className="navbar-links">
        <li>
          <NavLink to="/" end className={({ isActive }) => isActive ? 'active' : ''}>
            Home
          </NavLink>
        </li>
        <li>
          <NavLink to="/translate" className={({ isActive }) => isActive ? 'active' : ''}>
            Translate
          </NavLink>
        </li>
        <li>
          <NavLink to="/about" className={({ isActive }) => isActive ? 'active' : ''}>
            About
          </NavLink>
        </li>
      </ul>
    </nav>
  )
}

export default Navbar
