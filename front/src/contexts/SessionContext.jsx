import { createContext, useContext, useState } from 'react'

export const SessionContext = createContext()

export function useSession() {
  return useContext(SessionContext)
}

function armarSesion(datos) {
  return {
    _id: datos._id,
    name: datos.name,
    email: datos.email,
    rol: datos.rol === "admin" ? "admin" : "user",
    token: datos.token
  }
}

function leerSesion() {
  try {
    const datos = JSON.parse(localStorage.getItem('usuario'))
    if (!datos?.token) return null
    return armarSesion(datos)
  } catch (error) {
    return null
  }
}

export const SessionProvider = ({ children }) => {
  const [usuario, setUsuario] = useState(leerSesion)

  const login = (datos) => {
    const sesion = armarSesion(datos)
    setUsuario(sesion)
    localStorage.setItem('usuario', JSON.stringify(sesion))
  }

  const logout = () => {
    localStorage.removeItem('usuario')
    setUsuario(null)
  }

  return (
    <SessionContext.Provider value={{ usuario, login, logout }}>
      {children}
    </SessionContext.Provider>
  )
}
