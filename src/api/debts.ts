import { countPaid } from "../lib/format";
import type { Contact, Debt, LastPayment } from "../types";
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

export async function getLastPayments() {
  const debts = await getDebts();
  const list: LastPayment[] = [];

  for (const debt of debts) {
    if (debt.status === "pending") continue;
    const payments = await getPayments(debt.id);
    for (const payment of payments) {
      list.push({ ...payment, debt: debt });
    }
  }

  list.sort((a, b) => new Date(b.paid_at).getTime() - new Date(a.paid_at).getTime());
  return list.slice(0, 5);
}

export async function postPayment(id: string, payment: object) {
  await axiosRequest.post("/debts/" + id + "/payments", payment);
}
