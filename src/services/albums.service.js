import { call } from './api.service'

export function getAlbums() {
  return call('/api/albums')
}

export function getAlbumById(id) {
  return call('/api/albums/' + id)
}

export function getAlbumsByArtist(id) {
  return call('/api/artists/' + id + '/albums')
}

export function saveAlbum(album) {
  return call('/api/albums', 'POST', album)
}

export function updateAlbum(id, album) {
  return call('/api/albums/' + id, 'PATCH', album)
}

export function deleteAlbum(id) {
  return call('/api/albums/' + id, 'DELETE')
}
