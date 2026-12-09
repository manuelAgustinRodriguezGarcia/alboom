import { z } from "zod"

export const artistsSchema = z.object({
  name: z.string("El nombre es obligatorio").min(2, "El nombre debe tener como minimo 2 caracteres"),
  image: z.string("La imagen es obligatoria").min(1, "La imagen es obligatoria"),
  country: z.string("El país es obligatorio").min(2, "El país debe tener como minimo 2 caracteres"),
  description: z.string("La descripción es obligatoria").min(5, "La descripción debe tener como minimo 5 caracteres")
})
