import { MongoClient, ObjectId } from "mongodb"
import bcrypt from "bcrypt"
import jwt from "jsonwebtoken"

const client = new MongoClient(process.env.MONGO_URI)
const db = client.db("parcial2")

function rolDe(usuario) {
  return usuario?.rol === "admin" ? "admin" : "user"
}

export async function buscarPorId(id) {
  if (!ObjectId.isValid(id)) return null
  return db.collection("users").findOne(
    { _id: new ObjectId(id) },
    { projection: { password: 0 } }
  )
}

export async function saveUser(usuario) {
  const existe = await db.collection("users").findOne({ email: usuario.email })
  if (existe) {
    const error = new Error("El email ya está registrado")
    error.status = 400
    throw error
  }

  const password = await bcrypt.hash(usuario.password, 10)
  const nuevo = {
    name: usuario.name,
    email: usuario.email,
    password,
    rol: "user"
  }
  const result = await db.collection("users").insertOne(nuevo)

  return {
    _id: result.insertedId,
    name: nuevo.name,
    email: nuevo.email,
    rol: nuevo.rol
  }
}

export async function login(datos) {
  const usuario = await db.collection("users").findOne({ email: datos.email })
  if (!usuario) {
    const error = new Error("Email o contraseña incorrectos")
    error.status = 400
    throw error
  }

  const valido = await bcrypt.compare(datos.password, usuario.password)
  if (!valido) {
    const error = new Error("Email o contraseña incorrectos")
    error.status = 400
    throw error
  }

  const rol = rolDe(usuario)
  const token = jwt.sign(
    { id: usuario._id.toString(), email: usuario.email, rol },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  )

  return {
    _id: usuario._id,
    name: usuario.name,
    email: usuario.email,
    rol,
    token
  }
}

function errorHttp(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

function publico(usuario) {
  return {
    _id: usuario._id,
    name: usuario.name,
    email: usuario.email,
    rol: rolDe(usuario)
  }
}

function tokenDe(usuario) {
  const rol = rolDe(usuario)
  return jwt.sign(
    { id: usuario._id.toString(), email: usuario.email, rol },
    process.env.JWT_SECRET,
    { expiresIn: "2h" }
  )
}

async function emailOcupado(email, id) {
  const existe = await db.collection("users").findOne({ email })
  if (!existe) return false
  return String(existe._id) !== String(id)
}

export async function getUsers() {
  const lista = await db.collection("users").find({}, { projection: { password: 0 } }).toArray()
  return lista.map(publico)
}

export async function getUserById(id) {
  if (!ObjectId.isValid(id)) {
    throw errorHttp("Usuario no encontrado", 404)
  }
  const usuario = await buscarPorId(id)
  if (!usuario) {
    throw errorHttp("Usuario no encontrado", 404)
  }
  return publico(usuario)
}

export async function updateUser(id, datos) {
  if (!ObjectId.isValid(id)) {
    throw errorHttp("Usuario no encontrado", 404)
  }
  const actual = await db.collection("users").findOne({ _id: new ObjectId(id) })
  if (!actual) {
    throw errorHttp("Usuario no encontrado", 404)
  }
  if (await emailOcupado(datos.email, actual._id)) {
    throw errorHttp("El email ya está registrado", 400)
  }
  await db.collection("users").updateOne(
    { _id: actual._id },
    { $set: { name: datos.name, email: datos.email } }
  )
  return publico({ ...actual, name: datos.name, email: datos.email })
}

export async function deleteUser(id) {
  if (!ObjectId.isValid(id)) {
    throw errorHttp("Usuario no encontrado", 404)
  }
  const actual = await db.collection("users").findOne({ _id: new ObjectId(id) })
  if (!actual) {
    throw errorHttp("Usuario no encontrado", 404)
  }
  if (actual.rol === "admin") {
    throw errorHttp("No se puede eliminar una cuenta administradora", 403)
  }
  const artistas = await db.collection("artists").countDocuments({ userId: actual._id })
  const albumes = await db.collection("albums").countDocuments({ userId: actual._id })
  if (artistas > 0 || albumes > 0) {
    throw errorHttp("Primero debés eliminar los artistas y álbumes de este usuario", 409)
  }
  await db.collection("users").deleteOne({ _id: actual._id })
  return { _id: id }
}

export async function getProfile(id) {
  return getUserById(id)
}

export async function updateProfile(id, datos) {
  const actualizado = await updateUser(id, datos)
  const usuario = await db.collection("users").findOne({ _id: actualizado._id })
  return {
    ...publico(usuario),
    token: tokenDe(usuario)
  }
}
