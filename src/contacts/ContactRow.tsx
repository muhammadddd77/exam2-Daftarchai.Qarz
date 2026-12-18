import { useState } from "react";
import { Pencil, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { deleteContact } from "../api/contacts";
import { showMoney, sumLeft } from "../lib/format";
import type { Contact, Debt } from "../types";
import ContactForm from "./ContactForm";

export default function ContactRow({ contact, debts }: { contact: Contact; debts: Debt[] }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const total = sumLeft(debts, "they_owe_me") - sumLeft(debts, "i_owe_them");

  const mutation = useMutation({
    mutationFn: deleteContact,
    onSuccess: () => queryClient.invalidateQueries(),
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить контакт и все его долги?"))) mutation.mutate(contact.id);
  }

  return (
    <div className="row contact-row">
      <div className="flex min-w-0 items-center gap-3">
        <p className="avatar bg-page text-slate-500">{contact.name[0]}</p>
        <p className="truncate font-medium">{contact.name}</p>
      </div>
      <p className="truncate">{contact.phone || "—"}</p>
      <p className={total < 0 ? "font-semibold text-red-500" : "font-semibold text-green-600"}>{showMoney(total)}</p>
      <p className="truncate">{contact.note || "—"}</p>
      <div className="flex justify-end">
        <button onClick={() => setOpen(true)} title={t("Изменить")} className="icon-button"><Pencil /></button>
        <button onClick={onDelete} title={t("Удалить")} className="icon-button text-red-600"><Trash2 /></button>
      </div>

      {open && <ContactForm contact={contact} onClose={() => setOpen(false)} />}
    </div>
  );
}
