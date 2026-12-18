import axios from "axios"
import { saveTokens, clearTokens } from "./tokens"

export const api = "http://localhost:4000/api"

export const axiosRequest = axios.create({
  baseURL: api,
})

axiosRequest.interceptors.request.use((config) => {
  const token = localStorage.getItem("access_token")
  if (token) {
    config.headers.Authorization = "Bearer " + token
  }
  return config
})

async function RefreshFn(oldToken: string) {
  const token = localStorage.getItem("access_token")
  if (token && "Bearer " + token !== oldToken) {
    return token
  }

  const refreshToken = localStorage.getItem("refresh_token")
  const { data } = await axios.post(api + "/auth/refresh", { refreshToken: refreshToken })
  saveTokens(data.accessToken, data.refreshToken)
  return data.accessToken
}

axiosRequest.interceptors.response.use(
  (response) => {
    return response
  },
  async (error) => {
    const request = error.config

    if (error.response?.status === 401 && !request.retry && !request.url.startsWith("/auth/")) {
      request.retry = true
      try {
        const oldToken = request.headers.Authorization
        const newToken = await navigator.locks.request("refresh", () => RefreshFn(oldToken))
        request.headers.Authorization = "Bearer " + newToken
        return axiosRequest(request)
      } catch (err) {
        console.log(err)
        clearTokens()
        window.location.href = "/login"
      }
    }

    return Promise.reject(error)
  },
)
