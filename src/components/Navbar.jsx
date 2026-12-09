import { useState } from 'react'
import { NavLink, useNavigate } from 'react-router'
import { useSession } from '../contexts/SessionContext'

export const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false)
  const { usuario, logout } = useSession()
  const navigate = useNavigate()

  const handleToggle = () => setMenuOpen((prev) => !prev)
  const handleNavigate = () => setMenuOpen(false)

  const handleLogout = () => {
    logout()
    handleNavigate()
    navigate('/')
  }

  return (
    <header className="navbar">
      <div className="navbar_bar">
        <NavLink to="/" className="navbar_logo" onClick={handleNavigate}>
          <img className="navbar_logo_mark" src="/isotipo-alboom.png" alt="" />
          ALBOOM
        </NavLink>

        <button
          type="button"
          className={menuOpen ? 'navbar_toggle active' : 'navbar_toggle'}
          onClick={handleToggle}
          aria-label="Abrir menú"
        >
          <span></span>
          <span></span>
          <span></span>
        </button>

        <nav className={menuOpen ? 'navbar_links open' : 'navbar_links'}>
          <NavLink to="/" onClick={handleNavigate}>Inicio</NavLink>
          <NavLink to="/albumes" onClick={handleNavigate}>Álbumes</NavLink>
          <NavLink to="/artistas" onClick={handleNavigate}>Artistas</NavLink>
          {usuario ? (
            <>
              {usuario.rol === 'admin' && (
                <NavLink to="/admin" onClick={handleNavigate}>Administración</NavLink>
              )}
              <NavLink to="/perfil" onClick={handleNavigate}>Mi perfil</NavLink>
              <div className="navbar_account">
                <span className="navbar_links_user">{usuario.name}</span>
                <div className="navbar_account_menu">
                  <button type="button" onClick={handleLogout}>Cerrar sesión</button>
                </div>
              </div>
            </>
          ) : (
            <>
              <NavLink to="/login" onClick={handleNavigate}>Ingresar</NavLink>
              <NavLink to="/register" onClick={handleNavigate}>Registrarse</NavLink>
            </>
          )}
        </nav>
      </div>
    </header>
  )
}
