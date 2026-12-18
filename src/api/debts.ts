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
  const debts: Debt[] = data;
  const contacts: Contact[] = await getContacts();

  for (const debt of debts) {
    const contact = contacts.find((item) => item.id === debt.contact_id);
    if (contact) {
      debt.contact_name = contact.name;
      debt.folder_id = contact.folder_id;
    }

    debt.left = debt.amount;
    if (debt.status === "paid") debt.left = 0;
    if (debt.status === "partial") {
      const payments = await getPayments(debt.id);
      debt.left = Number((debt.amount - countPaid(payments)).toFixed(2));
    }
  }

  return debts;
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