import { useEffect, useState } from 'react'
import { Link } from 'react-router'
import { AlbumCard } from '../components/AlbumCard'
import { ArtistCard } from '../components/ArtistCard'
import { getAlbums } from '../services/albums.service'
import { getArtists } from '../services/artists.service'

export const Home = () => {
  const [catalogoAlbumes, setCatalogoAlbumes] = useState([])
  const [catalogoArtistas, setCatalogoArtistas] = useState([])
  const [busqueda, setBusqueda] = useState('')
  const [errorAlbumes, setErrorAlbumes] = useState('')
  const [errorArtistas, setErrorArtistas] = useState('')
  const [loadingAlbumes, setLoadingAlbumes] = useState(true)
  const [loadingArtistas, setLoadingArtistas] = useState(true)

  const albumes = catalogoAlbumes.slice(-4).reverse()
  const artistas = catalogoArtistas.slice(0, 4)
  const consulta = busqueda.trim().toLowerCase()

  const albumesEncontrados = consulta
    ? catalogoAlbumes.filter((album) => (
        (album.title || '').toLowerCase().includes(consulta) ||
        (album.genre || '').toLowerCase().includes(consulta) ||
        String(album.year || '').toLowerCase().includes(consulta) ||
        (album.artist?.name || '').toLowerCase().includes(consulta) ||
        (album.description || '').toLowerCase().includes(consulta)
      ))
    : []

  const artistasEncontrados = consulta
    ? catalogoArtistas.filter((artist) => (
        (artist.name || '').toLowerCase().includes(consulta) ||
        (artist.country || '').toLowerCase().includes(consulta) ||
        (artist.description || '').toLowerCase().includes(consulta)
      ))
    : []

  useEffect(() => {
    getAlbums()
      .then((datos) => {
        setCatalogoAlbumes(datos)
        setLoadingAlbumes(false)
      })
      .catch(() => {
        setErrorAlbumes('No se pudieron obtener los álbumes')
        setLoadingAlbumes(false)
      })
  }, [])

  useEffect(() => {
    getArtists()
      .then((datos) => {
        setCatalogoArtistas(datos)
        setLoadingArtistas(false)
      })
      .catch(() => {
        setErrorArtistas('No se pudieron obtener los artistas')
        setLoadingArtistas(false)
      })
  }, [])

  return (
    <section className="home">
      <section className="home_banner">
        <div className="home_banner_content">
          <p className="home_banner_kicker">TU UNIVERSO MUSICAL</p>
          <h1 className="home_banner_title">Tu música favorita, ordenada en un solo lugar</h1>
          <p className="home_banner_text">Descubrí artistas y explorá sus álbumes.</p>
          <div className="home_banner_actions">
            <Link className="button button_dark" to="/albumes">Explorar álbumes</Link>
            <Link className="button" to="/artistas">Ver artistas</Link>
          </div>
        </div>
        <img className="home_banner_mark" src="/isotipo-alboom.png" alt="" />
      </section>

      <section className="home_search" aria-label="Buscar en el catálogo">
        <div className="home_search_shell">
          <form className="home_search_bar" onSubmit={(evento) => evento.preventDefault()}>
            <input
              id="buscador-home"
              className="home_search_input"
              type="search"
              value={busqueda}
              onChange={(evento) => setBusqueda(evento.target.value)}
              placeholder="Álbumes, discos o artistas"
              autoComplete="off"
            />
            <label className="home_search_label" htmlFor="buscador-home">Buscar</label>
          </form>

          {consulta && (
            <div className="home_search_results" role="region" aria-live="polite">
              <div className="home_search_results_panel">
                <div className="home_search_group">
                  <h2>Álbumes</h2>
                  {loadingAlbumes && <p className="home_search_empty">Cargando álbumes...</p>}
                  {errorAlbumes && <p className="home_search_error">{errorAlbumes}</p>}
                  {!loadingAlbumes && !errorAlbumes && albumesEncontrados.length === 0 && (
                    <p className="home_search_empty">No se encontraron resultados.</p>
                  )}
                  {albumesEncontrados.length > 0 && (
                    <div className="home_search_list">
                      {albumesEncontrados.map((album) => (
                        <Link className="home_search_item" key={album._id} to={'/albumes/' + album._id}>
                          <span className="home_search_item_image">
                            {album.image && <img src={album.image} alt="" />}
                          </span>
                          <span className="home_search_item_text">
                            <span className="home_search_item_title">{album.title}</span>
                            <span className="home_search_item_meta">
                              {[album.artist?.name, album.year, album.genre].filter(Boolean).join(' · ')}
                            </span>
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>

                <div className="home_search_group">
                  <h2>Artistas</h2>
                  {loadingArtistas && <p className="home_search_empty">Cargando artistas...</p>}
                  {errorArtistas && <p className="home_search_error">{errorArtistas}</p>}
                  {!loadingArtistas && !errorArtistas && artistasEncontrados.length === 0 && (
                    <p className="home_search_empty">No se encontraron resultados.</p>
                  )}
                  {artistasEncontrados.length > 0 && (
                    <div className="home_search_list">
                      {artistasEncontrados.map((artist) => (
                        <Link className="home_search_item" key={artist._id} to={'/artistas/' + artist._id}>
                          <span className="home_search_item_image">
                            {artist.image && <img src={artist.image} alt="" />}
                          </span>
                          <span className="home_search_item_text">
                            <span className="home_search_item_title">{artist.name}</span>
                            {artist.country && <span className="home_search_item_meta">{artist.country}</span>}
                          </span>
                        </Link>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      <section className="home_prompts">
        <article className="home_prompt">
          <p className="home_prompt_text">¿No encontrás a tu artista favorito?</p>
          <Link className="button" to="/artistas/nuevo">Agregar artista</Link>
        </article>
        <article className="home_prompt">
          <p className="home_prompt_text">¿No encontrás a tu álbum favorito?</p>
          <Link className="button button_dark" to="/albumes/nuevo">Agregar álbum</Link>
        </article>
      </section>

      <section className="home_block">
        <div className="home_block_head">
          <h2>Últimos álbumes</h2>
          <Link to="/albumes">Ver todos</Link>
        </div>
        {loadingAlbumes && <p className="home_block_state">Cargando álbumes...</p>}
        {errorAlbumes && <p className="home_block_error">{errorAlbumes}</p>}
        {!loadingAlbumes && !errorAlbumes && albumes.length === 0 && (
          <p className="home_block_state">No hay álbumes</p>
        )}
        {albumes.length > 0 && (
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
        )}
      </section>

      <section className="home_block">
        <div className="home_block_head">
          <h2>Artistas</h2>
          <Link to="/artistas">Ver todos</Link>
        </div>
        {loadingArtistas && <p className="home_block_state">Cargando...</p>}
        {errorArtistas && <p className="home_block_error">{errorArtistas}</p>}
        {!loadingArtistas && !errorArtistas && artistas.length === 0 && (
          <p className="home_block_state">No hay artistas</p>
        )}
        {artistas.length > 0 && (
          <div className="artists_list">
            {artistas.map((artist) => (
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
    </section>
  )
}
