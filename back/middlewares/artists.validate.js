import { artistsSchema } from "../schemas/artists.js"

export async function validateArtist(req, res, next) {
  try {
    req.body = await artistsSchema.parseAsync(req.body)
    next()
  } catch (error) {
    const message = error.issues?.[0]?.message || "Datos inválidos"
    res.status(400).json({ message })
  }
}
