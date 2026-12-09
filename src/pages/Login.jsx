import { useState } from 'react'
import { Link, useNavigate } from 'react-router'
import { loginUser } from '../services/users.service'
import { useSession } from '../contexts/SessionContext'

export const Login = () => {
  const navigate = useNavigate()
  const { login } = useSession()
  const [error, setError] = useState('')

  const handleSubmit = (e) => {
    e.preventDefault()
    const email = e.target.email.value.trim()
    const password = e.target.password.value

    if (!email || !password) {
      setError('Completá los campos')
      return
    }
    if (!email.includes('@') || !email.includes('.')) {
      setError('El email no es válido')
      return
    }

    loginUser({ email, password })
      .then((datos) => {
        login(datos)
        navigate('/')
      })
      .catch((err) => {
        setError(err.message)
      })
  }

  return (
    <section className="login">
      <div className="login_cont">
        <h1 className="login_cont_title">Ingresar</h1>
        <form className="login_cont_form form" onSubmit={handleSubmit}>
          <div className="login_cont_form_item">
            <label className="form_label" htmlFor="email">Email</label>
            <input className="form_input" id="email" name="email" type="email" placeholder="ejemplo@correo.com" />
          </div>
          <div className="login_cont_form_item">
            <label className="form_label" htmlFor="password">Contraseña</label>
            <input className="form_input" id="password" name="password" type="password" placeholder="Tu contraseña" />
          </div>
          {error && <p className="login_cont_form_error">{error}</p>}
          <button className="button login_cont_form_btn" type="submit">Ingresar</button>
        </form>
        <Link className="login_cont_link" to="/register">Si no tiene cuenta, registrese</Link>
      </div>
    </section>
  )
}
