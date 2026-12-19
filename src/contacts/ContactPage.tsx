import { useState } from "react";
import { Plus, ReceiptText } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useParams } from "react-router";
import { getContact } from "../api/contacts";
import { getDebts } from "../api/debts";
import DebtForm from "../debts/DebtForm";
import DebtRow from "../debts/DebtRow";
import { showMoney, sumLeft } from "../lib/format";
import type { Contact, Debt } from "../types";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";
import Button from "../design/components/Button";
import Skeleton from "../design/components/Skeleton";
import StatCard from "../design/components/StatCard";

export default function ContactPage() {
  const { t } = useTranslation();
  const { id = "" } = useParams();
  const [open, setOpen] = useState(false);
  const { data: contact, isError } = useQuery<Contact>({ queryKey: ["contacts", id], queryFn: () => getContact(id) });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Контакт не найден")}</p>;
  if (!contact) return <Skeleton className="h-64" />;

  const list = debts.filter((debt) => debt.contact_id === id);
  const theyOwe = sumLeft(list, "they_owe_me");
  const iOwe = sumLeft(list, "i_owe_them");

  return (
    <div className="grid gap-4">
      <div className="page-header">
        <h1 className="title min-w-0 break-words">{contact.name}</h1>
        <Button onClick={() => setOpen(true)}><Plus /> {t("Добавить долг")}</Button>
      </div>

      <Card className="grid gap-3">
        <p className="flex justify-between gap-3">{t("Телефон")} <b>{contact.phone || "—"}</b></p>
        <p className="flex justify-between gap-3">Email <b className="truncate">{contact.email || "—"}</b></p>
        <p className="flex justify-between gap-3">{t("Заметка")} <b className="truncate">{contact.note || "—"}</b></p>
      </Card>

      <div className="grid gap-4 sm:grid-cols-3">
        <StatCard label={t("Чистый итог")} value={showMoney(theyOwe - iOwe)} />
        <StatCard label={t("Мне должны")} value={showMoney(theyOwe)} tone="green" />
        <StatCard label={t("Я должен")} value={showMoney(iOwe)} tone="red" />
      </div>

      <Card>
        <h2 className="subtitle">{t("Долги")}</h2>
        {list.length === 0 && <EmptyState icon={ReceiptText} text={t("Долгов нет")} />}
        {list.map((debt) => <DebtRow key={debt.id} debt={debt} />)}
      </Card>

      {open && <DebtForm name={contact.name} onClose={() => setOpen(false)} />}
    </div>
  );
}
