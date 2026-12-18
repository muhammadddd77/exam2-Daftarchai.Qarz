import axios from "axios";
import { api, axiosRequest, saveTokens } from "./axios";

export async function login(user: object) {
  const { data } = await axios.post(api + "/auth/login", user);
  saveTokens(data.accessToken, data.refreshToken);
}

export async function registerUser(user: object) {
  const { data } = await axios.post(api + "/auth/register", user);
  saveTokens(data.accessToken, data.refreshToken);
}

export async function logout() {
  await axiosRequest.post("/auth/logout", { refreshToken: localStorage.getItem("refresh_token") });
}

export async function getUsers() {
  const { data } = await axiosRequest.get("/users");
  return data;
}

export async function getUser() {
  const { data } = await axiosRequest.get("/users/me");
  return data;
}

export async function patchUser(user: object) {
  await axiosRequest.patch("/users/me", user);
}
