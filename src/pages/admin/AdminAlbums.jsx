import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AdminNav } from '../../components/AdminNav'
import { deleteAlbum, getAlbums } from '../../services/albums.service'

export const AdminAlbums = () => {
  const [albumes, setAlbumes] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAlbums()
      .then((lista) => {
        setAlbumes(lista)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const handleDelete = (album) => {
    if (!window.confirm('¿Eliminar este álbum?')) return
    deleteAlbum(album._id)
      .then(() => {
        setError('')
        setAlbumes((lista) => lista.filter((item) => item._id !== album._id))
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="admin">
      <AdminNav />
      <h1 className="admin_title">Álbumes</h1>
      {loading && <p className="admin_state">Cargando...</p>}
      {error && <p className="admin_error">{error}</p>}
      {!loading && albumes.length === 0 && <p className="admin_state">No hay álbumes.</p>}
      {albumes.length > 0 && (
        <div className="admin_table_wrap">
          <table className="admin_table">
            <thead>
              <tr>
                <th>Título</th>
                <th>Artista</th>
                <th>Año</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {albumes.map((album) => (
                <tr key={album._id}>
                  <td>{album.title}</td>
                  <td>{album.artist?.name}</td>
                  <td>{album.year}</td>
                  <td>
                    <div className="admin_actions">
                      <Link className="button button_secondary admin_action" to={'/albumes/' + album._id}>Ver</Link>
                      <Link className="button admin_action" to={'/albumes/editar/' + album._id}>Editar</Link>
                      <button className="button button_delete admin_action" type="button" onClick={() => handleDelete(album)}>Eliminar</button>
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
