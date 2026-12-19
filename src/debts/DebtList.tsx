import { Fragment, useState } from "react";
import { Download, ReceiptText, RotateCcw, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useSearchParams } from "react-router";
import { getContacts } from "../api/contacts";
import { getFolders } from "../api/folders";
import ArchiveRow from "../archive/ArchiveRow";
import { showDate } from "../lib/format";
import type { Contact, Debt, Folder } from "../types";
import DebtRow from "./DebtRow";
import EmptyState from "../design/components/EmptyState";
import Button from "../design/components/Button";

function filterDebts(debts: Debt[], search: string, contactId: string, folderId: string) {
  return debts.filter((debt) => {
    if (contactId && debt.contact_id !== contactId) return false;
    if (folderId && debt.folder_id !== folderId) return false;
    return debt.contact_name.toLowerCase().includes(search.toLowerCase());
  });
}

function sortDebts(list: Debt[], sort: string, archive?: boolean) {
  if (archive && sort === "new") list.sort((a, b) => b.created_at.localeCompare(a.created_at));
  if (sort === "amount") list.sort((a, b) => b.amount - a.amount);
  if (sort === "date") list.sort((a, b) => (a.due_date || "9999").localeCompare(b.due_date || "9999"));
}

function downloadCsv(list: Debt[]) {
  let text = "\uFEFF";
  for (const debt of list) {
    let amount = debt.amount;
    if (debt.direction === "i_owe_them") amount = -debt.amount;
    text += debt.contact_name + ";" + amount + ";" + showDate(debt.due_date) + "\n";
  }

  const link = document.createElement("a");
  link.href = URL.createObjectURL(new Blob([text]));
  link.download = "debts.csv";
  link.click();
}

export default function DebtList({ debts, archive }: { debts: Debt[]; archive?: boolean }) {
  const { t, i18n } = useTranslation();
  const [search, setSearch] = useState("");
  const [contactId, setContactId] = useState("");
  let defaultSort = "date";
  if (archive) defaultSort = "new";
  const [sort, setSort] = useState(defaultSort);
  const [params, setParams] = useSearchParams();
  const folderId = params.get("folder") || "";
  const { data: contacts } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });

  const list = filterDebts(debts, search, contactId, folderId);
  sortDebts(list, sort, archive);

  const hasFilters = search || contactId || folderId || sort !== defaultSort;

  function reset() {
    setSearch("");
    setContactId("");
    setSort(defaultSort);
    setParams({});
  }

  function getMonth(date: string) {
    return new Date(date).toLocaleDateString(i18n.language, { month: "long", year: "numeric" });
  }

  const showMonths = archive && sort === "new" && list.length > 5;

  return (
    <>
      <div className="filters">
        <div className="flex gap-3 sm:col-span-3 2xl:col-span-1">
          <label className="search">
            <Search />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Поиск по имени")} />
          </label>
          {hasFilters && (
            <Button onClick={reset} title={t("Сбросить фильтры")} aria-label={t("Сбросить фильтры")} color="white" className="px-3"><RotateCcw /> <span className="hidden sm:block">{t("Сбросить фильтры")}</span></Button>
          )}
          <Button onClick={() => downloadCsv(list)} title={t("Скачать")} aria-label={t("Скачать")} color="white" className="px-3"><Download /></Button>
        </div>
        <select value={contactId} onChange={(e) => setContactId(e.target.value)} title={t("Контакт")}>
          <option value="">{t("Все контакты")}</option>
          {contacts?.map((contact) => <option key={contact.id} value={contact.id}>{contact.name}</option>)}
        </select>
        <select value={folderId} onChange={(e) => setParams({ folder: e.target.value })} title={t("Папка")}>
          <option value="">{t("Все папки")}</option>
          {folders?.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
        </select>
        <select value={sort} onChange={(e) => setSort(e.target.value)} title={t("Порядок")}>
          <option value="new">{t("Сначала новые")}</option>
          <option value="amount">{t("Сначала большие")}</option>
          <option value="date">{t("Сначала срочные")}</option>
        </select>
      </div>

      {archive && (
        <div className="row head">
          <p>{t("Имя")}</p>
          <p>{t("Сумма")}</p>
          <p>{t("Статус")}</p>
          <p>{t("Описание")}</p>
        </div>
      )}
      {!archive && (
        <div className="row hidden text-sm text-slate-500 md:grid">
          <p>{t("Контакт")}</p>
          <p>{t("Долг")}</p>
          <p>{t("Срок возврата")}</p>
          <p>{t("Статус")}</p>
        </div>
      )}

      {debts.length === 0 && archive && <EmptyState picture="archive" text={t("Здесь появятся закрытые долги")} />}
      {debts.length > 0 && list.length === 0 && archive && <EmptyState picture="archive" text={t("В архиве пусто")} />}
      {list.length === 0 && !archive && <EmptyState icon={ReceiptText} text={t("Долгов нет")} />}
      {list.map((debt, index) => {
        if (!archive) return <DebtRow key={debt.id} debt={debt} />;
        const month = getMonth(debt.created_at);
        const isNewMonth = showMonths && (index === 0 || month !== getMonth(list[index - 1].created_at));
        return (
          <Fragment key={debt.id}>
            {isNewMonth && <h2 className="month">{month}</h2>}
            <ArchiveRow debt={debt} />
          </Fragment>
        );
      })}
    </>
  );
}
