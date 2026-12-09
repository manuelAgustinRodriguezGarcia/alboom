import { call } from './api.service'

export function registerUser(datos) {
  return call('/api/users', 'POST', datos)
}

export function loginUser(datos) {
  return call('/api/login', 'POST', datos)
}

export function getProfile() {
  return call('/api/profile')
}

export function updateProfile(datos) {
  return call('/api/profile', 'PATCH', datos)
}

export function getUsers() {
  return call('/api/users')
}

export function getUserById(id) {
  return call('/api/users/' + id)
}

export function updateUser(id, datos) {
  return call('/api/users/' + id, 'PATCH', datos)
}

export function deleteUser(id) {
  return call('/api/users/' + id, 'DELETE')
}
