const url = import.meta.env.VITE_API_URL

export function call(uri, method = 'GET', body) {
  let token = null
  try {
    token = JSON.parse(localStorage.getItem('usuario'))?.token
  } catch (error) {
    token = null
  }

  const headers = {
    'Content-Type': 'application/json'
  }
  if (token) {
    headers.authorization = 'Bearer ' + token
  }

  const options = { method, headers }
  if (body) {
    options.body = JSON.stringify(body)
  }

  return fetch(url + uri, options)
    .then(async (res) => {
      const datos = await res.json()
      if (!res.ok) {
        throw new Error(datos.message || 'No se pudo consultar el servidor')
      }
      return datos
    })
}
