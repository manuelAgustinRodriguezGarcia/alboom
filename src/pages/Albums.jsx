import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useSession } from '../contexts/SessionContext'
import { AlbumCard } from '../components/AlbumCard'
import { getAlbums } from '../services/albums.service'

export const Albums = () => {
  const { usuario } = useSession()
  const [albumes, setAlbumes] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getAlbums()
      .then((datos) => {
        setAlbumes(datos)
        setLoading(false)
      })
      .catch(() => {
        setError('No se pudieron obtener los álbumes')
        setLoading(false)
      })
  }, [])

  const mios = usuario ? albumes.filter((album) => album.userId === usuario._id) : []

  return (
    <section className="albums">
      <h1 className="albums_title">Álbumes</h1>
      <div className="albums_intro">
        <p className="albums_lead">Explorá los álbumes de la colección.</p>
        {usuario && <a className="albums_mine" href="#albumes-mios">Álbumes cargados por mí</a>}
      </div>
      <hr className="albums_divider" />
      {usuario && <Link className="button albums_new" to="/albumes/nuevo">Nuevo álbum</Link>}
      {loading && <p className="albums_state">Cargando álbumes...</p>}
      {error && <p className="albums_error">{error}</p>}
      {!loading && !error && albumes.length === 0 && <p className="albums_state">No hay álbumes</p>}
      <div className="albums_list">
        {albumes.map((album) => (
          <AlbumCard
            key={album._id}
            id={album._id}
            title={album.title}
            image={album.image}
            artist={album.artist?.name}
            year={album.year}
            genre={album.genre}
          />
        ))}
      </div>
      {usuario && !loading && !error && (
        <section className="albums_own" id="albumes-mios">
          <h2 className="albums_own_title">Álbumes cargados por mí</h2>
          <hr className="albums_divider" />
          {mios.length === 0 && <p className="albums_state">Todavía no cargaste álbumes.</p>}
          {mios.length > 0 && (
            <div className="albums_list">
              {mios.map((album) => (
                <AlbumCard
                  key={album._id}
                  id={album._id}
                  title={album.title}
                  image={album.image}
                  artist={album.artist?.name}
                  year={album.year}
                  genre={album.genre}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  )
}
