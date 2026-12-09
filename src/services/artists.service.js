import { call } from './api.service'

export function getArtists() {
  return call('/api/artists')
}

export function getArtistById(id) {
  return call('/api/artists/' + id)
}

export function saveArtist(artist) {
  return call('/api/artists', 'POST', artist)
}

export function updateArtist(id, artist) {
  return call('/api/artists/' + id, 'PATCH', artist)
}

export function deleteArtist(id) {
  return call('/api/artists/' + id, 'DELETE')
}
