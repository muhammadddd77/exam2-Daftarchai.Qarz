import { countPaid } from "../lib/format";
import type { Contact, Debt } from "../types";
import { axiosRequest } from "./axios";
import { getContacts } from "./contacts";

export async function getSummary() {
  const { data } = await axiosRequest.get("/dashboard/summary");
  return data;
}

export async function getDebts() {
  const { data } = await axiosRequest.get("/debts");
  const contacts = await getContacts();

  for (const debt of data as Debt[]) {
    const contact = contacts.find((item: Contact) => item.id === debt.contact_id);
    debt.contact_name = contact?.name;
    debt.folder_id = contact?.folder_id;

    debt.left = debt.amount;
    if (debt.status === "paid") debt.left = 0;
    if (debt.status === "partial") debt.left = debt.amount - countPaid(await getPayments(debt.id));
  }

  return data;
}

export async function postDebt(debt: object) {
  await axiosRequest.post("/debts", debt);
}

export async function patchDebt(id: string, debt: object) {
  await axiosRequest.patch("/debts/" + id, debt);
}

export async function deleteDebt(id: string) {
  await axiosRequest.delete("/debts/" + id);
}

export async function getPayments(id: string) {
  const { data } = await axiosRequest.get("/debts/" + id + "/payments");
  return data;
}

export async function postPayment(id: string, payment: object) {
  await axiosRequest.post("/debts/" + id + "/payments", payment);
}
