import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AdminNav } from '../../components/AdminNav'
import { deleteUser, getUsers } from '../../services/users.service'

function etiquetaRol(rol) {
  return rol === 'admin' ? 'Administrador' : 'Usuario'
}

export const AdminUsers = () => {
  const [usuarios, setUsuarios] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  const cargar = () => {
    getUsers()
      .then((lista) => {
        setUsuarios(lista)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }

  useEffect(() => {
    cargar()
  }, [])

  const handleDelete = (usuario) => {
    if (!window.confirm('¿Eliminar este usuario?')) return
    deleteUser(usuario._id)
      .then(() => {
        setError('')
        setUsuarios((lista) => lista.filter((item) => item._id !== usuario._id))
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="admin">
      <AdminNav />
      <h1 className="admin_title">Usuarios</h1>
      {loading && <p className="admin_state">Cargando...</p>}
      {error && <p className="admin_error">{error}</p>}
      {!loading && usuarios.length === 0 && <p className="admin_state">No hay usuarios.</p>}
      {usuarios.length > 0 && (
        <div className="admin_table_wrap">
          <table className="admin_table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>Email</th>
                <th>Rol</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {usuarios.map((usuario) => (
                <tr key={usuario._id}>
                  <td>{usuario.name}</td>
                  <td>{usuario.email}</td>
                  <td>{etiquetaRol(usuario.rol)}</td>
                  <td>
                    <div className="admin_actions">
                      <Link className="button admin_action" to={'/admin/usuarios/' + usuario._id}>Ver detalle</Link>
                      <button className="button button_delete admin_action" type="button" onClick={() => handleDelete(usuario)}>Eliminar</button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  )
}
