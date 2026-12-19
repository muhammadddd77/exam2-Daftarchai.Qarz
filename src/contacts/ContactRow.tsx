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
import { showToast } from "../design/components/toast";
import Avatar from "../design/components/Avatar";

function getAvatarColor(name: string) {
  let sum = 0;
  for (const letter of name) {
    sum = sum + letter.charCodeAt(0);
  }
  return "avatar-" + ((sum % 6) + 1);
}

export default function ContactRow({ contact, debts }: { contact: Contact; debts: Debt[] }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState(false);
  const [addDebt, setAddDebt] = useState(false);
  const total = sumLeft(debts, "they_owe_me") - sumLeft(debts, "i_owe_them");

  let totalClass = "contact-total";
  let sign = "";
  let label = "";
  if (total > 0) {
    totalClass = "contact-total contact-total--plus";
    sign = "+";
    label = t("Мне должны");
  }
  if (total < 0) {
    totalClass = "contact-total contact-total--minus";
    sign = "−";
    label = t("Я должен");
  }

  const mutation = useMutation({
    mutationFn: deleteContact,
    onSuccess: () => {
      queryClient.invalidateQueries();
      showToast(t("Удалено"));
    },
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить контакт и все его долги?"))) mutation.mutate(contact.id);
  }

  return (
    <div className="row contact-row fade-in relative">
      <Link to={"/contacts/" + contact.id} className="row-with-icon row-with-icon--wide row-stretch">
        <Avatar name={contact.name} className={getAvatarColor(contact.name)} />
        <div className="min-w-0">
          <p className="truncate font-medium">{contact.name}</p>
          <p className="truncate text-sm text-slate-500">{contact.email}</p>
        </div>
      </Link>
      <p className={contact.phone ? "truncate" : "truncate contact-cell--empty"}>{contact.phone || "—"}</p>
      <div className="min-w-0 text-right md:text-left">
        <p className={totalClass}>{sign}{showMoney(Math.abs(total))}</p>
        <p className="truncate text-sm text-slate-500">{label}</p>
      </div>
      <p className={contact.note ? "truncate" : "truncate contact-cell--empty"}>{contact.note || "—"}</p>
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
