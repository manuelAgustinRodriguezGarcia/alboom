import { useEffect, useState } from 'react'
import { useNavigate, useParams } from 'react-router'
import { useSession } from '../contexts/SessionContext'
import { getArtistById, updateArtist } from '../services/artists.service'

export const EditArtist = () => {
  const { id } = useParams()
  const navigate = useNavigate()
  const { usuario } = useSession()
  const [artist, setArtist] = useState(null)
  const [error, setError] = useState('')

  useEffect(() => {
    getArtistById(id)
      .then((datos) => {
        const puede = usuario.rol === "admin" || String(usuario._id) === String(datos.userId)
        if (!puede) {
          navigate('/artistas/' + id, { replace: true })
          return
        }
        setArtist(datos)
      })
      .catch(() => {
        setError('No se pudo obtener el artista')
      })
  }, [id, navigate, usuario._id, usuario.rol])

  const handleSubmit = (e) => {
    e.preventDefault()
    const datos = {
      name: e.target.name.value.trim(),
      image: e.target.image.value.trim(),
      country: e.target.country.value.trim(),
      description: e.target.description.value.trim()
    }

    if (!datos.name || !datos.image || !datos.country || !datos.description) {
      setError('Completá los campos')
      return
    }
    if (datos.name.length < 2) {
      setError('El nombre debe tener como minimo 2 caracteres')
      return
    }
    if (datos.country.length < 2) {
      setError('El país debe tener como minimo 2 caracteres')
      return
    }
    if (datos.description.length < 5) {
      setError('La descripción debe tener como minimo 5 caracteres')
      return
    }

    updateArtist(id, datos)
      .then(() => {
        navigate('/artistas/' + id)
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  if (error && !artist) {
    return (
      <section className="artist_form">
        <p className="artist_form_error">{error}</p>
      </section>
    )
  }

  if (!artist) {
    return (
      <section className="artist_form">
        <p className="artist_form_state">Cargando...</p>
      </section>
    )
  }

  return (
    <section className="artist_form">
      <h1 className="artist_form_title">Editar artista</h1>
      <form className="artist_form_form form" onSubmit={handleSubmit}>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="name">Nombre</label>
          <input className="form_input" id="name" name="name" type="text" defaultValue={artist.name} placeholder="Nombre del artista" />
        </div>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="image">URL de imagen</label>
          <input className="form_input" id="image" name="image" type="text" defaultValue={artist.image} placeholder="https://..." />
        </div>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="country">País</label>
          <input className="form_input" id="country" name="country" type="text" defaultValue={artist.country} placeholder="Argentina" />
        </div>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="description">Descripción</label>
          <textarea className="form_input" id="description" name="description" defaultValue={artist.description} placeholder="Contá algo sobre el artista"></textarea>
        </div>
        {error && <p className="artist_form_error">{error}</p>}
        <button className="button artist_form_btn" type="submit">Guardar</button>
      </form>
    </section>
  )
}
