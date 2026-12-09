import { loginSchema, profileSchema, usersSchema } from "../schemas/users.js"

export async function validateUser(req, res, next) {
  try {
    req.body = await usersSchema.parseAsync(req.body)
    next()
  } catch (error) {
    const message = error.issues?.[0]?.message || "Datos inválidos"
    res.status(400).json({ message })
  }
}

export async function validateProfile(req, res, next) {
  try {
    req.body = await profileSchema.parseAsync(req.body)
    next()
  } catch (error) {
    const message = error.issues?.[0]?.message || "Datos inválidos"
    res.status(400).json({ message })
  }
}

export async function validateLogin(req, res, next) {
  try {
    req.body = await loginSchema.parseAsync(req.body)
    next()
  } catch (error) {
    const message = error.issues?.[0]?.message || "Datos inválidos"
    res.status(400).json({ message })
  }
}
