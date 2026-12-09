import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useSession } from '../contexts/SessionContext'
import { deleteAlbum, getAlbumById } from '../services/albums.service'

export const AlbumDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario } = useSession()
  const [album, setAlbum] = useState(null)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAlbumById(id)
      .then((datos) => {
        setAlbum(datos)
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

  const handleDelete = () => {
    if (!window.confirm('¿Eliminar este álbum?')) return
    deleteAlbum(id)
      .then(() => navigate('/albumes'))
      .catch((err) => setError(err.message))
  }

  const propio = album && usuario && String(usuario._id) === String(album.userId)
  const puedeGestionar = propio || usuario?.rol === "admin"
  const cargadoPor = propio ? 'Tú' : album?.userName

  return (
    <section className="album">
      <Link className="album_back" to="/albumes">Volver a álbumes</Link>
      {loading && <p className="album_state">Cargando álbum...</p>}
      {error && <p className="album_error">{error}</p>}
      {album && (
        <div className="album_layout">
          <div className="album_cover">
            <img className="album_image" src={album.image} alt={album.title} />
          </div>
          <div className="album_info">
            <p className="album_info_label">ÁLBUM</p>
            <h1 className="album_info_title">{album.title}</h1>
            {album.artist ? (
              <div className="album_info_artist">
                <span>{album.artist.name}</span>
                <div className="album_info_artist_menu">
                  <Link to={'/artistas/' + album.artist._id}>Ver artista</Link>
                </div>
              </div>
            ) : (
              <p className="album_info_artist">Artista no disponible</p>
            )}
            <hr className="album_info_divider" />
            <div className="album_info_meta">
              <p className="album_info_year"><span>Año</span>{album.year}</p>
              <p className="album_info_genre"><span>Género</span>{album.genre}</p>
            </div>
            {album.description && (
              <p className="album_info_description">{album.description}</p>
            )}
            {puedeGestionar && (
              <div className="album_actions">
                <Link className="button" to={'/albumes/editar/' + album._id}>Editar</Link>
                <button className="button button_delete" type="button" onClick={handleDelete}>Eliminar</button>
              </div>
            )}
          </div>
        </div>
      )}
      {album && cargadoPor && (
        <p className="album_credit">
          Álbum cargado por <strong>{cargadoPor}</strong>
        </p>
      )}
    </section>
  )
}
