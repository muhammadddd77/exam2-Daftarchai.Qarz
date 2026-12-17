import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from './tokens'

const API_URL = import.meta.env.VITE_API_URL

export const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const token = getAccessToken()
  if (token) {
    config.headers.Authorization = `Bearer ${token}`
  }

  return config
})

let refreshPromise: Promise<string> | null = null

async function refreshTokens() {
  const response = await axios.post(`${API_URL}/auth/refresh`, {
    refreshToken: getRefreshToken(),
  })

  saveTokens(response.data.accessToken, response.data.refreshToken)
  return response.data.accessToken as string
}

type MyRequest = InternalAxiosRequestConfig & { _retry?: boolean }

api.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const request = error.config as MyRequest

    if (error.response?.status !== 401) {
      return Promise.reject(error)
    }

    if (request._retry || request.url?.startsWith('/auth/')) {
      return Promise.reject(error)
    }
    request._retry = true

    try {
      if (refreshPromise === null) {
        refreshPromise = refreshTokens()
      }
      const newToken = await refreshPromise
      refreshPromise = null

      request.headers.Authorization = `Bearer ${newToken}`
      return api(request)
    } catch (refreshError) {
      refreshPromise = null
      clearTokens()
      window.location.href = '/login'
      return Promise.reject(refreshError)
    }
  },
)