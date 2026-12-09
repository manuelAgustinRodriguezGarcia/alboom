import { useEffect, useState } from 'react'
import { Link, useNavigate, useParams } from 'react-router'
import { useSession } from '../contexts/SessionContext'
import { AlbumCard } from '../components/AlbumCard'
import { deleteArtist, getArtistById } from '../services/artists.service'
import { getAlbumsByArtist } from '../services/albums.service'

export const ArtistDetail = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario } = useSession()
  const [artist, setArtist] = useState(null)
  const [albums, setAlbums] = useState([])
  const [error, setError] = useState('')

  useEffect(() => {
    Promise.all([getArtistById(id), getAlbumsByArtist(id)])
      .then(([datos, lista]) => {
        setArtist(datos)
        setAlbums(lista)
      })
      .catch(() => {
        setError('No se pudo obtener el artista')
      })
  }, [id])

  const handleDelete = () => {
    if (!window.confirm('¿Eliminar este artista?')) return
    deleteArtist(id)
      .then(() => {
        navigate('/artistas')
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  if (!artist && error) {
    return (
      <section className="artist">
        <Link className="artist_back" to="/artistas">Volver a artistas</Link>
        <p className="artist_error">{error}</p>
      </section>
    )
  }

  if (!artist) {
    return (
      <section className="artist">
        <Link className="artist_back" to="/artistas">Volver a artistas</Link>
        <p className="artist_state">Cargando...</p>
      </section>
    )
  }

  const propio = usuario && String(usuario._id) === String(artist.userId)
  const puedeGestionar = usuario && (usuario.rol === "admin" || propio)
  const cargadoPor = propio ? 'Tú' : artist.userName

  return (
    <section className="artist">
      <Link className="artist_back" to="/artistas">Volver a artistas</Link>
      <div className="artist_layout">
        <div className="artist_side">
          <img className="artist_image" src={artist.image} alt={artist.name} />
          <div className="artist_info">
            <h1 className="artist_info_name">{artist.name}</h1>
            <p className="artist_info_country">{artist.country}</p>
            <h2 className="artist_info_title">Acerca de</h2>
            <p className="artist_info_description">{artist.description}</p>
          </div>
          {puedeGestionar && (
            <div className="artist_actions">
              <Link className="button" to={'/artistas/editar/' + artist._id}>Editar</Link>
              <button className="button button_delete" type="button" onClick={handleDelete}>Eliminar</button>
            </div>
          )}
        </div>
        <div className="artist_albums">
          <h2 className="artist_albums_title">Álbumes</h2>
          <hr className="artist_albums_divider" />
          {albums.length === 0 && <p className="artist_albums_empty">Todavía no tiene álbumes registrados.</p>}
          {albums.length > 0 && (
            <div className="albums_list">
              {albums.map((album) => (
                <AlbumCard
                  key={album._id}
                  id={album._id}
                  title={album.title}
                  image={album.image}
                  year={album.year}
                  genre={album.genre}
                />
              ))}
            </div>
          )}
          <Link className="button artist_albums_add" to={'/albumes/nuevo?artista=' + artist._id}>Agregar álbum</Link>
        </div>
      </div>
      {cargadoPor && (
        <p className="artist_credit">
          Artista cargado por <strong>{cargadoPor}</strong>
        </p>
      )}
      {error && <p className="artist_error">{error}</p>}
    </section>
  )
}
