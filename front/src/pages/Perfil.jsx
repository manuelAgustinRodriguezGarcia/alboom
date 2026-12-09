import { useEffect, useState } from 'react'
import { useSession } from '../contexts/SessionContext'
import { AlbumCard } from '../components/AlbumCard'
import { ArtistCard } from '../components/ArtistCard'
import { getAlbums } from '../services/albums.service'
import { getArtists } from '../services/artists.service'
import { getProfile, updateProfile } from '../services/users.service'

function validar(datos) {
  if (!datos.name || !datos.email) return 'Completá los campos'
  if (datos.name.length < 3) return 'El nombre debe tener como minimo 3 caracteres'
  if (!datos.email.includes('@') || !datos.email.includes('.')) return 'El email no es válido'
  return ''
}

export const Perfil = () => {
  const { usuario, login } = useSession()
  const [datos, setDatos] = useState(null)
  const [artistas, setArtistas] = useState([])
  const [albumes, setAlbumes] = useState([])
  const [form, setForm] = useState({ name: '', email: '' })
  const [editando, setEditando] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getProfile(), getArtists(), getAlbums()])
      .then(([perfil, listaArtistas, listaAlbumes]) => {
        setDatos(perfil)
        setForm({ name: perfil.name, email: perfil.email })
        setArtistas(listaArtistas.filter((artist) => String(artist.userId) === String(perfil._id)))
        setAlbumes(listaAlbumes.filter((album) => String(album.userId) === String(perfil._id)))
        setLoading(false)
      })
      .catch(() => {
        setError('No se pudo consultar el perfil')
        setLoading(false)
      })
  }, [])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const cambios = {
      name: form.name.trim(),
      email: form.email.trim()
    }
    const mensaje = validar(cambios)
    if (mensaje) {
      setError(mensaje)
      return
    }

    updateProfile(cambios)
      .then((perfil) => {
        login(perfil)
        setDatos(perfil)
        setForm({ name: perfil.name, email: perfil.email })
        setEditando(false)
        setError('')
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  const rol = datos?.rol === 'admin' ? 'Administrador' : 'Usuario'

  return (
    <section className="perfil">
      <h1 className="perfil_title">Mi perfil</h1>
      {loading && <p className="perfil_state">Cargando...</p>}
      {datos && (
        <>
          <section className="perfil_datos">
            <h2 className="perfil_subtitle">Datos personales</h2>
            {editando ? (
              <form className="form perfil_form" onSubmit={handleSubmit}>
                <div>
                  <label className="form_label" htmlFor="name">Nombre</label>
                  <input className="form_input" id="name" name="name" type="text" value={form.name} onChange={handleChange} />
                </div>
                <div>
                  <label className="form_label" htmlFor="email">Email</label>
                  <input className="form_input" id="email" name="email" type="email" value={form.email} onChange={handleChange} />
                </div>
                <div className="perfil_form_actions">
                  <button className="button" type="submit">Guardar</button>
                  <button className="button button_dark" type="button" onClick={() => {
                    setForm({ name: datos.name, email: datos.email })
                    setEditando(false)
                    setError('')
                  }}>Cancelar</button>
                </div>
              </form>
            ) : (
              <div className="perfil_card">
                <p className="perfil_text"><span>Nombre</span>{datos.name}</p>
                <p className="perfil_text"><span>Email</span>{datos.email}</p>
                <p className="perfil_text"><span>Rol</span>{rol}</p>
                <button className="button perfil_edit" type="button" onClick={() => setEditando(true)}>Editar perfil</button>
              </div>
            )}
          </section>

          <section className="perfil_bloque">
            <h2 className="perfil_subtitle">Mis artistas</h2>
            {artistas.length === 0 && <p className="perfil_state">Todavía no cargaste artistas.</p>}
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

          <section className="perfil_bloque">
            <h2 className="perfil_subtitle">Mis álbumes</h2>
            {albumes.length === 0 && <p className="perfil_state">Todavía no cargaste álbumes.</p>}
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
        </>
      )}
      {error && <p className="perfil_error">{error}</p>}
      {usuario && !datos && !loading && !error && <p className="perfil_state">No se pudo consultar el perfil</p>}
    </section>
  )
}
