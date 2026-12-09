import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { useSession } from '../contexts/SessionContext'
import { getArtists } from '../services/artists.service'
import { ArtistCard } from '../components/ArtistCard'

export const Artists = () => {
  const { usuario } = useSession()
  const [artists, setArtists] = useState([])
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArtists()
      .then((datos) => {
        setArtists(datos)
        setLoading(false)
      })
      .catch(() => {
        setError('No se pudieron obtener los artistas')
        setLoading(false)
      })
  }, [])

  const mios = usuario ? artists.filter((artist) => artist.userId === usuario._id) : []

  return (
    <section className="artists">
      <h1 className="artists_title">Artistas</h1>
      <div className="artists_intro">
        <p className="artists_lead">Conocé a los artistas y su música.</p>
        {usuario && <a className="artists_mine" href="#artistas-mios">Artistas cargados por mí</a>}
      </div>
      <hr className="artists_divider" />
      {usuario && <Link className="button artists_new" to="/artistas/nuevo">Nuevo artista</Link>}
      {loading && <p className="artists_state">Cargando...</p>}
      {error && <p className="artists_error">{error}</p>}
      {!loading && !error && artists.length === 0 && (
        <p className="artists_state">No hay artistas</p>
      )}
      <div className="artists_list">
        {artists.map((artist) => (
          <ArtistCard
            key={artist._id}
            id={artist._id}
            name={artist.name}
            image={artist.image}
            country={artist.country}
          />
        ))}
      </div>
      {usuario && !loading && !error && (
        <section className="artists_own" id="artistas-mios">
          <h2 className="artists_own_title">Artistas cargados por mí</h2>
          <hr className="artists_divider" />
          {mios.length === 0 && <p className="artists_state">Todavía no cargaste artistas.</p>}
          {mios.length > 0 && (
            <div className="artists_list">
              {mios.map((artist) => (
                <ArtistCard
                  key={artist._id}
                  id={artist._id}
                  name={artist.name}
                  image={artist.image}
                  country={artist.country}
                />
              ))}
            </div>
          )}
        </section>
      )}
    </section>
  )
}
