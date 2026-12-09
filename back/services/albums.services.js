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

async function sumarArtista(album) {
  const artist = await db.collection("artists").findOne({ _id: album.artistId })
  return {
    _id: album._id,
    title: album.title,
    image: album.image,
    year: album.year,
    genre: album.genre,
    description: album.description,
    artistId: album.artistId,
    userId: album.userId,
    artist: artist ? { _id: artist._id, name: artist.name } : null
  }
}

export async function getAlbums() {
  const albums = await db.collection("albums").find().toArray()
  const lista = []
  for (const album of albums) {
    lista.push(await sumarArtista(album))
  }
  return lista
}

export async function getAlbumById(id) {
  const album = await db.collection("albums").findOne({ _id: new ObjectId(id) })
  if (!album) {
    const error = new Error("Álbum no encontrado")
    error.status = 404
    throw error
  }
  const completo = await sumarArtista(album)
  completo.userName = await nombreDeUsuario(album.userId)
  return completo
}

export async function getAlbumsByArtist(id) {
  return db.collection("albums").find({ artistId: new ObjectId(id) }).toArray()
}

function errorHttp(message, status) {
  const error = new Error(message)
  error.status = status
  return error
}

export async function saveAlbum(album, userId) {
  const artistId = new ObjectId(album.artistId)
  const artist = await db.collection("artists").findOne({ _id: artistId })
  if (!artist) {
    throw errorHttp("El artista no existe", 400)
  }
  if (String(artist.userId) !== String(userId)) {
    throw errorHttp("No podés asociar el álbum a un artista ajeno", 403)
  }

  const nuevo = {
    title: album.title,
    image: album.image,
    year: album.year,
    genre: album.genre,
    description: album.description,
    artistId,
    userId: new ObjectId(userId)
  }
  const result = await db.collection("albums").insertOne(nuevo)

  return {
    _id: result.insertedId,
    ...nuevo
  }
}

export async function updateAlbum(id, album, userId, rol) {
  const actual = await db.collection("albums").findOne({ _id: new ObjectId(id) })
  if (!actual) {
    throw errorHttp("Álbum no encontrado", 404)
  }
  const esDueno = String(actual.userId) === String(userId)
  if (rol !== "admin" && !esDueno) {
    throw errorHttp("No tenés permiso para modificar este álbum", 403)
  }

  const artistId = new ObjectId(album.artistId)
  const artist = await db.collection("artists").findOne({ _id: artistId })
  if (!artist) {
    throw errorHttp("El artista no existe", 400)
  }
  if (String(artist.userId) !== String(actual.userId)) {
    throw errorHttp("No podés asociar el álbum a un artista de otro propietario", 403)
  }

  const cambios = {
    title: album.title,
    image: album.image,
    year: album.year,
    genre: album.genre,
    description: album.description,
    artistId
  }
  await db.collection("albums").updateOne(
    { _id: actual._id },
    { $set: cambios }
  )

  return {
    _id: id,
    ...cambios
  }
}

export async function deleteAlbum(id, userId, rol) {
  const actual = await db.collection("albums").findOne({ _id: new ObjectId(id) })
  if (!actual) {
    throw errorHttp("Álbum no encontrado", 404)
  }
  const esDueno = String(actual.userId) === String(userId)
  if (rol !== "admin" && !esDueno) {
    throw errorHttp("No tenés permiso para modificar este álbum", 403)
  }
  await db.collection("albums").deleteOne({ _id: actual._id })
  return { message: "Álbum eliminado" }
}
