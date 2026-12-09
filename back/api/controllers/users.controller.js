import * as usersService from "../../services/users.services.js"

export async function saveUser(req, res) {
  try {
    const user = await usersService.saveUser(req.body)
    res.status(201).json(user)
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message })
    }
    res.status(500).json({ message: "No se pudo guardar el usuario" })
  }
}

export async function loginUser(req, res) {
  try {
    const user = await usersService.login(req.body)
    res.status(200).json(user)
  } catch (error) {
    if (error.status) {
      return res.status(error.status).json({ message: error.message })
    }
    res.status(500).json({ message: "No se pudo iniciar sesión" })
  }
}

function responderError(res, error, mensaje) {
  if (error.status) {
    return res.status(error.status).json({ message: error.message })
  }
  res.status(500).json({ message: mensaje })
}

export async function getUsers(req, res) {
  try {
    const users = await usersService.getUsers()
    res.status(200).json(users)
  } catch (error) {
    responderError(res, error, "No se pudieron obtener los usuarios")
  }
}

export async function getUserById(req, res) {
  try {
    const user = await usersService.getUserById(req.params.id)
    res.status(200).json(user)
  } catch (error) {
    responderError(res, error, "No se pudo obtener el usuario")
  }
}

export async function updateUser(req, res) {
  try {
    const user = await usersService.updateUser(req.params.id, req.body)
    res.status(200).json(user)
  } catch (error) {
    responderError(res, error, "No se pudo modificar el usuario")
  }
}

export async function deleteUser(req, res) {
  try {
    const user = await usersService.deleteUser(req.params.id)
    res.status(200).json(user)
  } catch (error) {
    responderError(res, error, "No se pudo eliminar el usuario")
  }
}

export async function getProfile(req, res) {
  try {
    const perfil = await usersService.getProfile(req.usuario.id)
    res.status(200).json(perfil)
  } catch (error) {
    responderError(res, error, "No se pudo consultar el perfil")
  }
}

export async function updateProfile(req, res) {
  try {
    const perfil = await usersService.updateProfile(req.usuario.id, req.body)
    res.status(200).json(perfil)
  } catch (error) {
    responderError(res, error, "No se pudo modificar el perfil")
  }
}
