const BASE = '/api'

function getToken() {
  return localStorage.getItem('auth_token')
}

async function request(method, path, body = null) {
  const token = getToken()

  const opts = {
    method,
    headers: {
      'Content-Type': 'application/json',
      Accept: 'application/json',
      ...(token ? { Authorization: `Bearer ${token}` } : {}),
    },
  }

  if (body !== null) opts.body = JSON.stringify(body)

  const res = await fetch(`${BASE}${path}`, opts)

  if (res.status === 401) {
    localStorage.removeItem('auth_token')
    localStorage.removeItem('auth_user')
    window.location.href = '/login'
    return
  }

  if (res.status === 204) return null

  const json = await res.json().catch(() => null)

  if (!res.ok) {
    const err = new Error(json?.message ?? `Erro ${res.status}`)
    err.status = res.status
    err.errors = json?.errors ?? {}
    throw err
  }

  return json
}

export const http = {
  get:    (path)       => request('GET',    path),
  post:   (path, body) => request('POST',   path, body),
  put:    (path, body) => request('PUT',    path, body),
  delete: (path)       => request('DELETE', path),
}
