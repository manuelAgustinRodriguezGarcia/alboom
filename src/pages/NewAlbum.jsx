import { useEffect, useState } from 'react'
import { Link, useNavigate, useSearchParams } from 'react-router'
import { useSession } from '../contexts/SessionContext'
import { getArtists } from '../services/artists.service'
import { saveAlbum } from '../services/albums.service'

function validar(datos) {
  if (datos.title.length < 2) return 'El título debe tener como minimo 2 caracteres'
  if (!datos.image) return 'La imagen es obligatoria'
  if (datos.year === '' || Number.isNaN(Number(datos.year))) return 'El año es obligatorio'
  if (datos.genre.length < 2) return 'El género debe tener como minimo 2 caracteres'
  if (datos.description.length < 5) return 'La descripción debe tener como minimo 5 caracteres'
  if (!datos.artistId) return 'El artista es obligatorio'
  return ''
}

export const NewAlbum = () => {
  const navigate = useNavigate()
  const { usuario } = useSession()
  const [searchParams] = useSearchParams()
  const artistaInicial = searchParams.get('artista') || ''
  const [artistas, setArtistas] = useState([])
  const [form, setForm] = useState({
    title: '',
    image: '',
    year: '',
    genre: '',
    description: '',
    artistId: ''
  })
  const [error, setError] = useState('')
  const [loading, setLoading] = useState(true)

  useEffect(() => {
    getArtists()
      .then((datos) => {
        const propios = datos.filter((artist) => artist.userId === usuario._id)
        setArtistas(propios)
        if (propios.some((artist) => String(artist._id) === artistaInicial)) {
          setForm((actual) => ({ ...actual, artistId: artistaInicial }))
        }
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [artistaInicial, usuario._id])

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value })
  }

  const handleSubmit = (e) => {
    e.preventDefault()
    const datos = {
      title: form.title.trim(),
      image: form.image.trim(),
      year: form.year,
      genre: form.genre.trim(),
      description: form.description.trim(),
      artistId: form.artistId
    }
    const mensaje = validar(datos)
    if (mensaje) {
      setError(mensaje)
      return
    }

    saveAlbum({
      ...datos,
      year: Number(datos.year)
    })
      .then((album) => navigate('/albumes/' + album._id))
      .catch((err) => setError(err.message))
  }

  if (loading) {
    return (
      <section className="album_form">
        <p className="album_form_state">Cargando artistas...</p>
      </section>
    )
  }

  if (error && artistas.length === 0) {
    return (
      <section className="album_form">
        <p className="album_form_error">{error}</p>
        <Link className="album_form_link" to="/albumes">Volver</Link>
      </section>
    )
  }

  if (artistas.length === 0) {
    return (
      <section className="album_form">
        <h1 className="album_form_title">Nuevo álbum</h1>
        <p className="album_form_state">No hay artistas disponibles.</p>
        <Link className="album_form_link" to="/artistas/nuevo">Crear artista</Link>
      </section>
    )
  }

  return (
    <section className="album_form">
      <h1 className="album_form_title">Nuevo álbum</h1>
      <form className="form" onSubmit={handleSubmit}>
        <div className="album_form_item">
          <label className="form_label" htmlFor="title">Título</label>
          <input className="form_input" id="title" name="title" type="text" value={form.title} onChange={handleChange} placeholder="Título del álbum" />
        </div>
        <div className="album_form_item">
          <label className="form_label" htmlFor="image">URL de imagen</label>
          <input className="form_input" id="image" name="image" type="text" value={form.image} onChange={handleChange} placeholder="https://..." />
        </div>
        <div className="album_form_item">
          <label className="form_label" htmlFor="year">Año</label>
          <input className="form_input" id="year" name="year" type="number" value={form.year} onChange={handleChange} placeholder="2024" />
        </div>
        <div className="album_form_item">
          <label className="form_label" htmlFor="genre">Género</label>
          <input className="form_input" id="genre" name="genre" type="text" value={form.genre} onChange={handleChange} placeholder="Rock, pop, jazz..." />
        </div>
        <div className="album_form_item">
          <label className="form_label" htmlFor="description">Descripción</label>
          <textarea className="form_input" id="description" name="description" value={form.description} onChange={handleChange} placeholder="Contá algo sobre el álbum" />
        </div>
        <div className="album_form_item">
          <label className="form_label" htmlFor="artistId">Artista</label>
          <select className="form_input" id="artistId" name="artistId" value={form.artistId} onChange={handleChange}>
            <option value="">Seleccionar artista</option>
            {artistas.map((artist) => (
              <option key={artist._id} value={artist._id}>{artist.name}</option>
            ))}
          </select>
        </div>
        {error && <p className="album_form_error">{error}</p>}
        <button className="button album_form_btn" type="submit">Guardar</button>
      </form>
      <Link className="album_form_link" to="/albumes">Volver</Link>
    </section>
  )
}
