import { useState } from "react";
import { Download } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getContacts } from "../api/contacts";
import { getFolders } from "../api/folders";
import { showDate } from "../lib/format";
import type { Contact, Debt, Folder } from "../types";
import DebtRow from "./DebtRow";

export default function DebtList({ debts }: { debts: Debt[] }) {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const [contactId, setContactId] = useState("");
  const [folderId, setFolderId] = useState("");
  const [sort, setSort] = useState("new");
  const { data: contacts } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });

  const list = debts
    .filter((debt) => debt.contact_name?.toLowerCase().includes(search.toLowerCase()))
    .filter((debt) => contactId === "" || debt.contact_id === contactId)
    .filter((debt) => folderId === "" || debt.folder_id === folderId);

  if (sort === "amount") list.sort((a, b) => b.amount - a.amount);
  if (sort === "date") list.sort((a, b) => (a.due_date || "9999").localeCompare(b.due_date || "9999"));

  function download() {
    const rows = list.map((debt) => {
      const amount = debt.direction === "they_owe_me" ? debt.amount : -debt.amount;
      return debt.contact_name + ";" + amount + ";" + showDate(debt.due_date);
    });
    const link = document.createElement("a");
    link.href = URL.createObjectURL(new Blob(["\uFEFF" + rows.join("\n")]));
    link.download = "debts.csv";
    link.click();
  }

  return (
    <>
      <div className="flex items-center gap-3">
        <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Поиск по имени")} />
        <button onClick={download} title={t("Скачать")} className="icon-button"><Download /></button>
      </div>

      <div className="my-3 grid gap-3 sm:grid-cols-3">
        <select value={contactId} onChange={(e) => setContactId(e.target.value)} title={t("Контакт")}>
          <option value="">{t("Все контакты")}</option>
          {contacts?.map((contact) => <option key={contact.id} value={contact.id}>{contact.name}</option>)}
        </select>
        <select value={folderId} onChange={(e) => setFolderId(e.target.value)} title={t("Папка")}>
          <option value="">{t("Все папки")}</option>
          {folders?.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} title={t("Порядок")}>
          <option value="new">{t("Сначала новые")}</option>
          <option value="amount">{t("Сначала большие")}</option>
          <option value="date">{t("Сначала срочные")}</option>
        </select>
      </div>

      <div className="row hidden text-sm text-slate-500 md:grid">
        <p>{t("Контакт")}</p>
        <p>{t("Долг")}</p>
        <p>{t("Срок возврата")}</p>
        <p>{t("Статус")}</p>
      </div>
      {list.length === 0 && <p className="mt-4">{t("Долгов нет")}</p>}
      {list.map((debt) => <DebtRow key={debt.id} debt={debt} />)}
    </>
  );
}
