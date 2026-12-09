import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AdminNav } from '../../components/AdminNav'
import { deleteArtist, getArtists } from '../../services/artists.service'

export const AdminArtists = () => {
  const [artistas, setArtistas] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArtists()
      .then((lista) => {
        setArtistas(lista)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [])

  const handleDelete = (artist) => {
    if (!window.confirm('¿Eliminar este artista?')) return
    deleteArtist(artist._id)
      .then(() => {
        setError('')
        setArtistas((lista) => lista.filter((item) => item._id !== artist._id))
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="admin">
      <AdminNav />
      <h1 className="admin_title">Artistas</h1>
      {loading && <p className="admin_state">Cargando...</p>}
      {error && <p className="admin_error">{error}</p>}
      {!loading && artistas.length === 0 && <p className="admin_state">No hay artistas.</p>}
      {artistas.length > 0 && (
        <div className="admin_table_wrap">
          <table className="admin_table">
            <thead>
              <tr>
                <th>Nombre</th>
                <th>País</th>
                <th>Acciones</th>
              </tr>
            </thead>
            <tbody>
              {artistas.map((artist) => (
                <tr key={artist._id}>
                  <td>{artist.name}</td>
                  <td>{artist.country}</td>
                  <td>
                    <div className="admin_actions">
                      <Link className="button button_secondary admin_action" to={'/artistas/' + artist._id}>Ver</Link>
                      <Link className="button admin_action" to={'/artistas/editar/' + artist._id}>Editar</Link>
                      <button className="button button_delete admin_action" type="button" onClick={() => handleDelete(artist)}>Eliminar</button>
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
