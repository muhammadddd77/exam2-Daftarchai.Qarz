import { getContacts, patchContact, postContact } from "../api/contacts";
import { patchDebt, postDebt } from "../api/debts";
import type { Contact, Debt } from "../types";
import type { DebtFormData } from "./schema";

export async function addDebt(form: DebtFormData) {
  const contacts: Contact[] = await getContacts();
  let contact = contacts.find((item) => item.name.toLowerCase() === form.name.toLowerCase());
  if (!contact) contact = (await postContact({ name: form.name })) as Contact;

  await postDebt({
    contact_id: contact.id,
    direction: form.direction,
    amount: form.amount,
    currency: "TJS",
    due_date: form.due_date || undefined,
    description: form.description,
  });

  if (form.folder_id) await patchContact(contact.id, { folder_id: form.folder_id });
}

export async function editDebt(debt: Debt, form: DebtFormData) {
  const paid = Number((debt.amount - debt.left).toFixed(2));

  let status = "pending";
  if (paid > 0) status = "partial";
  if (paid >= form.amount) status = "paid";

  await patchDebt(debt.id, {
    direction: form.direction,
    amount: form.amount,
    status: status,
    due_date: form.due_date || undefined,
    description: form.description,
  });

  if (form.folder_id) await patchContact(debt.contact_id, { folder_id: form.folder_id });
}
