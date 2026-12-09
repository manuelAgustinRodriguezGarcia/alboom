import { Link } from 'react-router'
import { AdminNav } from '../../components/AdminNav'

export const Admin = () => {
  return (
    <section className="admin">
      <AdminNav />
      <h1 className="admin_title">Administración de ALBOOM</h1>
      <div className="admin_access">
        <Link className="admin_access_card" to="/admin/usuarios">
          <h2>Usuarios</h2>
          <p>Consultar, editar y eliminar cuentas.</p>
        </Link>
        <Link className="admin_access_card" to="/admin/artistas">
          <h2>Artistas</h2>
          <p>Consultar, editar y eliminar artistas.</p>
        </Link>
        <Link className="admin_access_card" to="/admin/albumes">
          <h2>Álbumes</h2>
          <p>Consultar, editar y eliminar álbumes.</p>
        </Link>
      </div>
    </section>
  )
}
