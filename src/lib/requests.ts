import { axiosRequest } from "./api"

export async function getUser() {
  const { data } = await axiosRequest.get("/users/me")
  return data
}

export async function getSummary() {
  const { data } = await axiosRequest.get("/dashboard/summary")
  return data
}

export async function getContacts() {
  const { data } = await axiosRequest.get("/contacts")
  return data
}

export async function getDebts() {
  const { data } = await axiosRequest.get("/debts")
  return data
}
