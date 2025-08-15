import axios from 'axios'

const API_BASE = import.meta.env.VITE_API_BASE || 'http://localhost:5000/api'

export const api = axios.create({ baseURL: API_BASE })

export function withAuth(token) {
  const inst = axios.create({ baseURL: API_BASE })
  inst.interceptors.request.use((config) => {
    if (token) config.headers.Authorization = `Bearer ${token}`
    return config
  })
  return inst
}
