import { z } from "zod"

export const usersSchema = z.object({
  name: z.string("El nombre es obligatorio").min(3, "El nombre debe tener como minimo 3 caracteres"),
  email: z.email("El correo tiene que ser valido"),
  password: z.string("La contraseña es obligatoria").min(8, "Como minimo debe tener 8 caracteres"),
  confirmPassword: z.string("La confirmación es obligatoria")
}).refine((data) => data.password === data.confirmPassword, {
  error: "Las contraseñas no coinciden",
  path: ["confirmPassword"]
})

export const profileSchema = z.object({
  name: z.string("El nombre es obligatorio").min(3, "El nombre debe tener como minimo 3 caracteres"),
  email: z.email("El correo tiene que ser valido")
})

export const loginSchema = z.object({
  email: z.email("El correo tiene que ser valido"),
  password: z.string("La contraseña es obligatoria").min(1, "La contraseña es obligatoria")
})
