import { useState } from "react";
import { Banknote, SquarePen, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { deleteContact } from "../api/contacts";
import DebtForm from "../debts/DebtForm";
import Actions from "../layout/Actions";
import { showMoney, sumLeft } from "../lib/format";
import type { Contact, Debt } from "../types";
import ContactForm from "./ContactForm";
import getAvatarColor from "./avatarColor";

export default function ContactRow({ contact, debts }: { contact: Contact; debts: Debt[] }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState(false);
  const [addDebt, setAddDebt] = useState(false);
  const total = sumLeft(debts, "they_owe_me") - sumLeft(debts, "i_owe_them");

  let color = "";
  let sign = "";
  let label = "";
  if (total > 0) {
    color = "text-green-600";
    sign = "+";
    label = t("Мне должны");
  }
  if (total < 0) {
    color = "text-red-500";
    sign = "−";
    label = t("Я должен");
  }

  const mutation = useMutation({
    mutationFn: deleteContact,
    onSuccess: () => queryClient.invalidateQueries(),
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить контакт и все его долги?"))) mutation.mutate(contact.id);
  }

  return (
    <div className="row contact-row fade-in relative">
      <Link to={"/contacts/" + contact.id} className="col-span-2 flex min-w-0 items-center gap-3 after:absolute after:inset-0 md:col-span-1">
        <p className={"avatar " + getAvatarColor(contact.name)}>{contact.name[0]}</p>
        <div className="min-w-0">
          <p className="truncate font-medium">{contact.name}</p>
          <p className="truncate text-sm text-slate-500">{contact.email}</p>
        </div>
      </Link>
      <p className={"truncate " + (contact.phone ? "" : "hidden md:block")}>{contact.phone || "—"}</p>
      <div className="min-w-0 text-right md:text-left">
        <p className={"truncate font-semibold " + color}>{sign}{showMoney(Math.abs(total))}</p>
        <p className="truncate text-sm text-slate-500">{label}</p>
      </div>
      <p className={"truncate " + (contact.note ? "" : "hidden md:block")}>{contact.note || "—"}</p>
      <div className="relative z-10 ml-auto">
        <Actions>
          <button onClick={() => setAddDebt(true)}><Banknote /> {t("Добавить долг")}</button>
          <button onClick={() => setEdit(true)}><SquarePen /> {t("Редактировать")}</button>
          <button onClick={onDelete} className="text-red-600"><Trash2 /> {t("Удалить")}</button>
        </Actions>
      </div>

      {addDebt && <DebtForm name={contact.name} onClose={() => setAddDebt(false)} />}
      {edit && <ContactForm contact={contact} onClose={() => setEdit(false)} />}
    </div>
  );
}
