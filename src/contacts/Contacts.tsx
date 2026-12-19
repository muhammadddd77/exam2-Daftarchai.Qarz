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
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";
import Button from "../design/components/Button";
import Skeleton from "../design/components/Skeleton";

export default function Contacts() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [search, setSearch] = useState("");
  const [folderId, setFolderId] = useState("");
  const { data: contacts, isError } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!contacts) return <Skeleton className="h-64" />;

  const list = contacts.filter((contact) => {
    if (folderId && contact.folder_id !== folderId) return false;
    return contact.name.toLowerCase().includes(search.toLowerCase());
  });

  return (
    <div className="grid gap-4">
      <div className="page-header">
        <h1 className="title">{t("Контакты")}</h1>
        <Button onClick={() => setOpen(true)} color="orange"><Plus /> {t("Добавить контакт")}</Button>
      </div>

      <Card>
        <div className="contact-filters">
          <label className="search">
            <Search />
            <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Поиск по имени")} />
          </label>
          <select value={folderId} onChange={(e) => setFolderId(e.target.value)} title={t("Папка")} className="mt-0">
            <option value="">{t("Все папки")}</option>
            {folders?.map((folder) => <option key={folder.id} value={folder.id}>{folder.name}</option>)}
          </select>
        </div>

        <div className="row contact-row head">
          <p>{t("Имя")}</p>
          <p>{t("Телефон")}</p>
          <p>{t("Чистый итог")}</p>
          <p>{t("Заметка")}</p>
          <p className="text-right">{t("Действия")}</p>
        </div>
        {contacts.length === 0 && <EmptyState picture="people" text={t("Контактов нет")} buttonText={t("Добавить контакт")} onClick={() => setOpen(true)} />}
        {contacts.length > 0 && list.length === 0 && <EmptyState picture="people" text={t("Контактов нет")} />}
        {list.map((contact) => <ContactRow key={contact.id} contact={contact} debts={debts.filter((debt) => debt.contact_id === contact.id)} />)}
      </Card>

      {open && <ContactForm onClose={() => setOpen(false)} />}
    </div>
  );
}
