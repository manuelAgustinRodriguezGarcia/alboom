import * as albumsService from "../../services/albums.services.js"

function responderError(res, error, mensaje) {
  if (error.status) {
    return res.status(error.status).json({ message: error.message })
  }
  if (error.name === "BSONError") {
    return res.status(400).json({ message: "Id inválido" })
  }
  res.status(500).json({ message: mensaje })
}

export async function getAlbums(req, res) {
  try {
    const albums = await albumsService.getAlbums()
    res.status(200).json(albums)
  } catch (error) {
    responderError(res, error, "No se pudieron obtener los álbumes")
  }
}

export async function getAlbumById(req, res) {
  try {
    const album = await albumsService.getAlbumById(req.params.id)
    res.status(200).json(album)
  } catch (error) {
    responderError(res, error, "No se pudo obtener el álbum")
  }
}

export async function getAlbumsByArtist(req, res) {
  try {
    const albums = await albumsService.getAlbumsByArtist(req.params.id)
    res.status(200).json(albums)
  } catch (error) {
    responderError(res, error, "No se pudieron obtener los álbumes")
  }
}

export async function saveAlbum(req, res) {
  try {
    const album = await albumsService.saveAlbum(req.body, req.usuario.id)
    res.status(201).json(album)
  } catch (error) {
    responderError(res, error, "No se pudo guardar el álbum")
  }
}

export async function updateAlbum(req, res) {
  try {
    const album = await albumsService.updateAlbum(req.params.id, req.body, req.usuario.id, req.usuario.rol)
    res.status(200).json(album)
  } catch (error) {
    responderError(res, error, "No se pudo modificar el álbum")
  }
}

export async function deleteAlbum(req, res) {
  try {
    const album = await albumsService.deleteAlbum(req.params.id, req.usuario.id, req.usuario.rol)
    res.status(200).json(album)
  } catch (error) {
    responderError(res, error, "No se pudo eliminar el álbum")
  }
}
