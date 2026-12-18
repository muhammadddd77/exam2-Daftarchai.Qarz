import { axiosRequest } from "./axios";

export async function getContacts() {
  const { data } = await axiosRequest.get("/contacts");
  return data;
}

export async function getContact(id: string) {
  const { data } = await axiosRequest.get("/contacts/" + id);
  return data;
}

export async function postContact(contact: object) {
  const { data } = await axiosRequest.post("/contacts", contact);
  return data;
}

export async function patchContact(id: string, contact: object) {
  await axiosRequest.patch("/contacts/" + id, contact);
}

export async function deleteContact(id: string) {
  await axiosRequest.delete("/contacts/" + id);
}
