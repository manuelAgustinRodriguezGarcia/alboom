import { z } from "zod"
import { ObjectId } from "mongodb"

export const albumsSchema = z.object({
  title: z.string("El título es obligatorio").min(2, "El título debe tener como minimo 2 caracteres"),
  image: z.string("La imagen es obligatoria").min(1, "La imagen es obligatoria"),
  year: z.number("El año es obligatorio"),
  genre: z.string("El género es obligatorio").min(2, "El género debe tener como minimo 2 caracteres"),
  description: z.string("La descripción es obligatoria").min(5, "La descripción debe tener como minimo 5 caracteres"),
  artistId: z.string("El artista es obligatorio").refine((id) => ObjectId.isValid(id), {
    error: "El artista no es válido"
  })
})
