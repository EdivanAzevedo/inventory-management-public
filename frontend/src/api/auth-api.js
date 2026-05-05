import { http } from './http-client.js'

export const authApi = {
  login:    (email, password) => http.post('/auth/login',    { email, password }),
  register: (data)            => http.post('/auth/register', data),
  logout:   ()                => http.post('/auth/logout'),
}
