import { useEffect, useState } from 'react'
import { Link, useParams } from 'react-router'
import { AdminNav } from '../../components/AdminNav'
import { AlbumCard } from '../../components/AlbumCard'
import { ArtistCard } from '../../components/ArtistCard'
import { getAlbums } from '../../services/albums.service'
import { getArtists } from '../../services/artists.service'
import { getUserById, updateUser } from '../../services/users.service'

function validar(datos) {
  if (!datos.name || !datos.email) return 'Completá los campos'
  if (datos.name.length < 3) return 'El nombre debe tener como minimo 3 caracteres'
  if (!datos.email.includes('@') || !datos.email.includes('.')) return 'El email no es válido'
  return ''
}

function etiquetaRol(rol) {
  return rol === 'admin' ? 'Administrador' : 'Usuario'
}

export const AdminUserDetail = () => {
  const { id } = useParams()
  const [datos, setDatos] = useState(null)
  const [artistas, setArtistas] = useState([])
  const [albumes, setAlbumes] = useState([])
  const [form, setForm] = useState({ name: '', email: '' })
  const [editando, setEditando] = useState(false)
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    Promise.all([getUserById(id), getArtists(), getAlbums()])
      .then(([usuario, listaArtistas, listaAlbumes]) => {
        setDatos(usuario)
        setForm({ name: usuario.name, email: usuario.email })
        setArtistas(listaArtistas.filter((artist) => String(artist.userId) === String(usuario._id)))
        setAlbumes(listaAlbumes.filter((album) => String(album.userId) === String(usuario._id)))
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [id])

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

    updateUser(id, cambios)
      .then((usuario) => {
        setDatos(usuario)
        setForm({ name: usuario.name, email: usuario.email })
        setEditando(false)
        setError('')
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="admin">
      <AdminNav />
      <Link className="admin_back" to="/admin/usuarios">Volver a usuarios</Link>
      <h1 className="admin_title">Detalle de usuario</h1>
      {loading && <p className="admin_state">Cargando...</p>}
      {datos && (
        <>
          <section className="admin_bloque">
            <h2 className="admin_subtitle">Datos</h2>
            {editando ? (
              <form className="form admin_form" onSubmit={handleSubmit}>
                <div>
                  <label className="form_label" htmlFor="name">Nombre</label>
                  <input className="form_input" id="name" name="name" type="text" value={form.name} onChange={handleChange} />
                </div>
                <div>
                  <label className="form_label" htmlFor="email">Email</label>
                  <input className="form_input" id="email" name="email" type="email" value={form.email} onChange={handleChange} />
                </div>
                <div className="admin_form_actions">
                  <button className="button" type="submit">Guardar</button>
                  <button className="button button_dark" type="button" onClick={() => {
                    setForm({ name: datos.name, email: datos.email })
                    setEditando(false)
                    setError('')
                  }}>Cancelar</button>
                </div>
              </form>
            ) : (
              <div className="admin_card">
                <p className="admin_text"><span>Nombre</span>{datos.name}</p>
                <p className="admin_text"><span>Email</span>{datos.email}</p>
                <p className="admin_text"><span>Rol</span>{etiquetaRol(datos.rol)}</p>
                <button className="button admin_edit" type="button" onClick={() => setEditando(true)}>Editar</button>
              </div>
            )}
          </section>

          <section className="admin_bloque">
            <h2 className="admin_subtitle">Artistas asociados</h2>
            {artistas.length === 0 && <p className="admin_state">Este usuario no tiene artistas.</p>}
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

          <section className="admin_bloque">
            <h2 className="admin_subtitle">Álbumes asociados</h2>
            {albumes.length === 0 && <p className="admin_state">Este usuario no tiene álbumes.</p>}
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
      {error && <p className="admin_error">{error}</p>}
    </section>
  )
}
