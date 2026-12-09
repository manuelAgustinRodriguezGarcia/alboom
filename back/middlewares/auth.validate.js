import jwt from "jsonwebtoken"
import { buscarPorId } from "../services/users.services.js"

export async function validateToken(req, res, next) {
  try {
    const auth = req.headers.authorization
    if (!auth) throw new Error()
    const [bearer, token] = auth.split(" ")
    if (bearer != "Bearer" || !token) throw new Error()
    const payload = jwt.verify(token, process.env.JWT_SECRET)
    const actual = await buscarPorId(payload.id)
    if (!actual) {
      return res.status(401).json({ message: "Token inválido" })
    }
    req.usuario = {
      id: actual._id.toString(),
      email: actual.email,
      rol: actual.rol
    }
    next()
  } catch (error) {
    res.status(401).json({ message: "Token inválido" })
  }
}

export function validateRol(roles) {
  return (req, res, next) => {
    if (roles.includes(req.usuario?.rol)) {
      next()
    } else {
      res.status(403).json({ message: "Usuario no autorizado" })
    }
  }
}
