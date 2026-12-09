import { Navigate } from 'react-router'
import { useSession } from '../contexts/SessionContext'

export const ProtectedRoute = ({ children, rol }) => {
  const { usuario } = useSession()

  if (!usuario) {
    return <Navigate to="/login" />
  }

  if (rol && !rol.includes(usuario.rol)) {
    return <Navigate to="/" />
  }

  return children
}
