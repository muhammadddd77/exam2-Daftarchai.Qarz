import { axiosRequest } from "./axios";

export async function getFolders() {
  const { data } = await axiosRequest.get("/folders");
  return data;
}

export async function postFolder(folder: object) {
  await axiosRequest.post("/folders", folder);
}

export async function patchFolder(id: string, folder: object) {
  await axiosRequest.patch("/folders/" + id, folder);
}

export async function deleteFolder(id: string) {
  await axiosRequest.delete("/folders/" + id);
}
