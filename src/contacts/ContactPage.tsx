import { useState } from "react";
import { Plus, ReceiptText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";
import { getContact } from "../api/contacts";
import { getDebts } from "../api/debts";
import DebtForm from "../debts/DebtForm";
import DebtRow from "../debts/DebtRow";
import Empty from "../layout/Empty";
import { showMoney, sumLeft } from "../lib/format";
import type { Contact, Debt } from "../types";

export default function ContactPage() {
  const { t } = useTranslation();
  const { id = "" } = useParams();
  const [open, setOpen] = useState(false);
  const { data: contact, isError } = useQuery<Contact>({ queryKey: ["contacts", id], queryFn: () => getContact(id) });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Контакт не найден")}</p>;
  if (!contact) return <p>{t("Загрузка")}</p>;

  const list = debts.filter((debt) => debt.contact_id === id);
  const theyOwe = sumLeft(list, "they_owe_me");
  const iOwe = sumLeft(list, "i_owe_them");

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="title min-w-0 break-words">{contact.name}</h1>
        <button onClick={() => setOpen(true)} className="button"><Plus /> {t("Добавить долг")}</button>
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        <div className="card grid gap-3">
          <p className="flex justify-between gap-3">{t("Телефон")} <b>{contact.phone || "—"}</b></p>
          <p className="flex justify-between gap-3">Email <b className="truncate">{contact.email || "—"}</b></p>
          <p className="flex justify-between gap-3">{t("Заметка")} <b className="truncate">{contact.note || "—"}</b></p>
        </div>

        <div className="card grid gap-3">
          <p className="flex justify-between">{t("Чистый итог")} <b>{showMoney(theyOwe - iOwe)}</b></p>
          <p className="flex justify-between">{t("Мне должны")} <b className="text-green-600">{showMoney(theyOwe)}</b></p>
          <p className="flex justify-between">{t("Я должен")} <b className="text-red-500">{showMoney(iOwe)}</b></p>
        </div>
      </div>

      <div className="card">
        <h2 className="subtitle">{t("Долги")}</h2>
        {list.length === 0 && <Empty icon={ReceiptText} text={t("Долгов нет")} />}
        {list.map((debt) => <DebtRow key={debt.id} debt={debt} />)}
      </div>

      {open && <DebtForm name={contact.name} onClose={() => setOpen(false)} />}
    </div>
  );
}
