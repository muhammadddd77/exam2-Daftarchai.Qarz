import { useState } from "react";
import { Plus, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getContacts } from "../api/contacts";
import { getDebts } from "../api/debts";
import { getFolders } from "../api/folders";
import type { Contact, Debt, Folder } from "../types";
import ContactForm from "./ContactForm";
import ContactRow from "./ContactRow";

export default function Contacts() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [folderId, setFolderId] = useState("");
  const { data: contacts } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  const list = contacts?.filter((contact) => {
    if (folderId && contact.folder_id !== folderId) return false;
    return contact.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="title">{t("Контакты")}</h1>
        <button onClick={() => setOpen(true)} className="button"><Plus /> {t("Добавить контакт")}</button>
      </div>

      <div className="card">
        <div className="grid gap-3 md:grid-cols-[2fr_1fr]">
          <label className="search">
            <Search />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Поиск по имени")} />
          </label>
          <select value={folderId} onChange={(e) => setFolderId(e.target.value)} title={t("Папка")}>
            <option value="">{t("Все папки")}</option>
            {folders?.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
          </select>
        </div>

        <div className="row contact-row mt-3 hidden text-sm text-slate-500 md:grid">
          <p>{t("Имя")}</p>
          <p>{t("Телефон")}</p>
          <p>{t("Чистый итог")}</p>
          <p>{t("Заметка")}</p>
        </div>
        {list?.length === 0 && <p className="mt-4">{t("Контактов нет")}</p>}
        {list?.map((contact) => <ContactRow key={contact.id} contact={contact} debts={debts.filter((debt) => debt.contact_id === contact.id)} />)}
      </div>

      {open && <ContactForm onClose={() => setOpen(false)} />}
    </div>
  )
}