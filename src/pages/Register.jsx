import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { registerUser } from '../services/users.service'

export const Register = () => {
  const navigate = useNavigate()
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const name = e.target.name.value.trim()
    const email = e.target.email.value.trim()
    const password = e.target.password.value
    const confirmPassword = e.target.confirmPassword.value

    if (!name || !email || !password || !confirmPassword) {
      setError('Completá los campos')
      return
    }
    if (name.length < 3) {
      setError('El nombre debe tener como minimo 3 caracteres')
      return
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('El email no es válido')
      return
    }
    if (password.length < 8) {
      setError('Como minimo debe tener 8 caracteres')
      return
    }
    if (password !== confirmPassword) {
      setError('Las contraseñas no coinciden')
      return
    }

    registerUser({ name, email, password, confirmPassword })
      .then(() => {
        navigate('/login')
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="register">
      <div className="register_cont">
        <h1 className="register_cont_title">Registrarse</h1>
        <form className="register_cont_form form" onSubmit={handleSubmit}>
          <div className="register_cont_form_item">
            <label className="form_label" htmlFor="name">Nombre</label>
            <input className="form_input" id="name" name="name" type="text" placeholder="Tu nombre" />
          </div>
          <div className="register_cont_form_item">
            <label className="form_label" htmlFor="email">Email</label>
            <input className="form_input" id="email" name="email" type="email" placeholder="ejemplo@correo.com" />
          </div>
          <div className="register_cont_form_item">
            <label className="form_label" htmlFor="password">Contraseña</label>
            <input className="form_input" id="password" name="password" type="password" placeholder="Mínimo 8 caracteres" />
          </div>
          <div className="register_cont_form_item">
            <label className="form_label" htmlFor="confirmPassword">Confirmar contraseña</label>
            <input className="form_input" id="confirmPassword" name="confirmPassword" type="password" placeholder="Repetí tu contraseña" />
          </div>
          {error && <p className="register_cont_form_error">{error}</p>}
          <button className="button register_cont_form_btn" type="submit">Registrarse</button>
        </form>
        <Link className="register_cont_link" to="/login">Si ya tiene una cuenta ingrese ahora.</Link>
      </div>
    </section>
  )
}
