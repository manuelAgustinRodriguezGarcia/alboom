import { albumsSchema } from "../schemas/albums.js"

export async function validateAlbum(req, res, next) {
  try {
    req.body = await albumsSchema.parseAsync(req.body)
    next()
  } catch (error) {
    const message = error.issues?.[0]?.message || "Datos inválidos"
    res.status(400).json({ message })
  }
}
