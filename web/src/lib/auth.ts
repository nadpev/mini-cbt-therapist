import api from './api'

export function getToken() {
  return localStorage.getItem('token')
}

export function setToken(token: string) {
  localStorage.setItem('token', token)
}

export async function login(email: string, password: string) {
  const form = new FormData()
  form.append('username', email)
  form.append('password', password)
  const res = await api.post('/auth/login', form)
  return res.data
}

export async function register(payload: { email: string; name: string; password: string }) {
  const res = await api.post('/auth/register', payload)
  return res.data
}
