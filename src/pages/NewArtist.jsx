import { useState } from 'react'
import { useNavigate } from 'react-router'
import { saveArtist } from '../services/artists.service'

export const NewArtist = () => {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const artist = {
      name: e.target.name.value.trim(),
      image: e.target.image.value.trim(),
      country: e.target.country.value.trim(),
      description: e.target.description.value.trim()
    }

    if (!artist.name || !artist.image || !artist.country || !artist.description) {
      setError('Completá los campos')
      return
    }
    if (artist.name.length < 2) {
      setError('El nombre debe tener como minimo 2 caracteres')
      return
    }
    if (artist.country.length < 2) {
      setError('El país debe tener como minimo 2 caracteres')
      return
    }
    if (artist.description.length < 5) {
      setError('La descripción debe tener como minimo 5 caracteres')
      return
    }

    saveArtist(artist)
      .then((guardado) => {
        navigate('/artistas/' + guardado._id)
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="artist_form">
      <h1 className="artist_form_title">Nuevo artista</h1>
      <form className="artist_form_form form" onSubmit={handleSubmit}>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="name">Nombre</label>
          <input className="form_input" id="name" name="name" type="text" placeholder="Nombre del artista" />
        </div>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="image">URL de imagen</label>
          <input className="form_input" id="image" name="image" type="text" placeholder="https://..." />
        </div>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="country">País</label>
          <input className="form_input" id="country" name="country" type="text" placeholder="Argentina" />
        </div>
        <div className="artist_form_item">
          <label className="form_label" htmlFor="description">Descripción</label>
          <textarea className="form_input" id="description" name="description" placeholder="Contá algo sobre el artista"></textarea>
        </div>
        {error && <p className="artist_form_error">{error}</p>}
        <button className="button artist_form_btn" type="submit">Guardar</button>
      </form>
    </section>
  )
}
