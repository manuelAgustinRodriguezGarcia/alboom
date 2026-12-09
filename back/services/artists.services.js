import { MongoClient, ObjectId } from "mongodb"

const client = new MongoClient(process.env.MONGO_URI)
const db = client.db("parcial2")

async function nombreDeUsuario(userId) {
  if (!userId) return ""
  const usuario = await db.collection("users").findOne(
    { _id: userId },
    { projection: { name: 1 } }
  )
  return usuario?.name || ""
}

export async function getArtists() {
  const artists = await db.collection("artists").find().toArray()
  return artists
}

export async function getArtistById(id) {
  const artist = await db.collection("artists").findOne({ _id: new ObjectId(id) })
  if (!artist) return artist
  const userName = await nombreDeUsuario(artist.userId)
  return { ...artist, userName }
}

export async function saveArtist(artist, userId) {
  const nuevo = {
    name: artist.name,
    image: artist.image,
    country: artist.country,
    description: artist.description,
    userId: new ObjectId(userId)
  }
  const result = await db.collection("artists").insertOne(nuevo)
  return { ...nuevo, _id: result.insertedId }
}

function errorHttp(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

async function artistaEditable(id, userId, rol) {
  const actual = await db.collection("artists").findOne({ _id: new ObjectId(id) })
  if (!actual) {
    throw errorHttp("Artista no encontrado", 404)
  }
  const esDueno = String(actual.userId) === String(userId)
  if (rol !== "admin" && !esDueno) {
    throw errorHttp("No tenés permiso para modificar este artista", 403)
  }
  return actual
}

export async function updateArtist(id, artist, userId, rol) {
  const actual = await artistaEditable(id, userId, rol)
  const datos = {
    name: artist.name,
    image: artist.image,
    country: artist.country,
    description: artist.description
  }
  await db.collection("artists").updateOne(
    { _id: actual._id },
    { $set: datos }
  )
  return { _id: id, ...datos }
}

export async function deleteArtist(id, userId, rol) {
  const actual = await artistaEditable(id, userId, rol)
  const asociados = await db.collection("albums").countDocuments({ artistId: actual._id })
  if (asociados > 0) {
    throw errorHttp("Primero debés eliminar los álbumes asociados a este artista", 409)
  }
  await db.collection("artists").deleteOne({ _id: actual._id })
  return { _id: id }
}
