import * as artistsService from "../../services/artists.services.js"

export async function getArtists(req, res) {
  try {
    const artists = await artistsService.getArtists()
    res.status(200).json(artists)
  } catch (error) {
    res.status(500).json({ message: "No se pudieron obtener los artistas" })
  }
}

export async function getArtistById(req, res) {
  try {
    const artist = await artistsService.getArtistById(req.params.id)
    if (!artist) {
      return res.status(404).json({ message: "Artista no encontrado" })
    }
    res.status(200).json(artist)
  } catch (error) {
    res.status(500).json({ message: "No se pudo obtener el artista" })
  }
}

export async function saveArtist(req, res) {
  try {
    const artist = await artistsService.saveArtist(req.body, req.usuario.id)
    res.status(201).json(artist)
  } catch (error) {
    res.status(500).json({ message: "No se pudo guardar el artista" })
  }
}

export async function updateArtist(req, res) {
  try {
    const artist = await artistsService.updateArtist(req.params.id, req.body, req.usuario.id, req.usuario.rol)
    res.status(200).json(artist)
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message })
    }
    res.status(500).json({ message: "No se pudo modificar el artista" })
  }
}

export async function deleteArtist(req, res) {
  try {
    const artist = await artistsService.deleteArtist(req.params.id, req.usuario.id, req.usuario.rol)
    res.status(200).json(artist)
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message })
    }
    res.status(500).json({ message: "No se pudo eliminar el artista" })
  }
}
