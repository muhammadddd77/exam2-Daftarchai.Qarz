import axios from "axios";

export const api = "http://localhost:4000/api";

export const axiosRequest = axios.create({ baseURL: api });

export function saveTokens(accessToken: string, refreshToken: string) {
  localStorage.setItem("access_token", accessToken);
  localStorage.setItem("refresh_token", refreshToken);
}

export function clearTokens() {
  localStorage.removeItem("access_token");
  localStorage.removeItem("refresh_token");
}

axiosRequest.interceptors.request.use((config) => {
  config.headers.Authorization = "Bearer " + localStorage.getItem("access_token");
  return config;
});

async function refresh(oldToken: string) {
  const token = localStorage.getItem("access_token");
  if (token && "Bearer " + token !== oldToken) return;

  const refreshToken = localStorage.getItem("refresh_token");
  const { data } = await axios.post(api + "/auth/refresh", { refreshToken });
  saveTokens(data.accessToken, data.refreshToken);
}

axiosRequest.interceptors.response.use(
  (response) => response,
  async (error) => {
    if (error.response?.status !== 401) throw error;

    const request = error.config;
    try {
      await navigator.locks.request("refresh", () => refresh(request.headers.Authorization));
    } catch {
      clearTokens();
      window.location.href = "/login";
      throw error;
    }

    request.headers.Authorization = "Bearer " + localStorage.getItem("access_token");
    return axios(request);
  },
);
