import axios from 'axios'
import type { InternalAxiosRequestConfig } from 'axios'
import { getAccessToken, getRefreshToken, saveTokens, clearTokens } from './tokens'
import type { TokensResponse } from '../types'

const API_URL = import.meta.env.VITE_API_URL

export const api = axios.create({
  baseURL: API_URL,
})

api.interceptors.request.use((config) => {
  const accessToken = getAccessToken()

  if (accessToken) {
    config.headers.Authorization = `Bearer ${accessToken}`
  }

  return config
})

let refreshPromise: Promise<string> | null = null

async function refreshAccessToken() {
  const refreshToken = getRefreshToken()

  if (!refreshToken) {
    throw new Error('No refresh token')
  }

  const response = await axios.post<TokensResponse>(`${API_URL}/auth/refresh`, {
    refreshToken: refreshToken,
  })

  saveTokens(response.data.accessToken, response.data.refreshToken)
  return response.data.accessToken
}

function logout() {
  clearTokens()

  if (window.location.pathname !== '/login') {
    window.location.href = '/login'
  }
}

type RetryRequest = InternalAxiosRequestConfig & { _retry?: boolean }

api.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const originalRequest = error.config as RetryRequest
    const status = error.response?.status
    const isAuthUrl = originalRequest.url?.startsWith('/auth/')

    if (status !== 401) {
      return Promise.reject(error)
    }

    if (originalRequest._retry || isAuthUrl) {
      return Promise.reject(error)
    }

    originalRequest._retry = true

    try {
      if (refreshPromise === null) {
        refreshPromise = refreshAccessToken()
      }

      const newAccessToken = await refreshPromise
      refreshPromise = null

      originalRequest.headers.Authorization = `Bearer ${newAccessToken}`
      return api(originalRequest)
    } catch (refreshError) {
      refreshPromise = null
      logout()
      return Promise.reject(refreshError)
    }
  },
)
