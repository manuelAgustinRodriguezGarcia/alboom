import { NavLink } from 'react-router'

export const AdminNav = () => {
  return (
    <nav className="admin_nav" aria-label="Secciones de administración">
      <NavLink to="/admin" end>Administración</NavLink>
      <NavLink to="/admin/usuarios">Usuarios</NavLink>
      <NavLink to="/admin/artistas">Artistas</NavLink>
      <NavLink to="/admin/albumes">Álbumes</NavLink>
      <NavLink to="/">Volver al catálogo</NavLink>
    </nav>
  )
}

export const AdminShell = ({ children }) => {
  return (
    <section className="admin">
      <AdminNav />
      <div className="admin_main">{children}</div>
    </section>
  )
}
