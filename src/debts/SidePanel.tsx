import { useState } from "react";
import { ChevronRight, Folder as FolderIcon, Search } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getContacts } from "../api/contacts";
import { getFolders } from "../api/folders";
import type { Contact, Folder } from "../types";

export default function SidePanel() {
  const { t } = useTranslation();
  const [search, setSearch] = useState("");
  const { data: folders = [] } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: contacts = [] } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });

  const list = contacts.filter((contact) => contact.name.toLowerCase().includes(search.toLowerCase()));

  return (
    <div className="grid gap-4">
      <div className="card">
        <Link to="/folders" className="subtitle flex items-center gap-1">{t("Папки")} <ChevronRight className="text-accent" /></Link>
        <div className="mt-3 grid grid-cols-2 gap-3">
          {folders.map((folder) => (
            <Link key={folder.id} to={"/debts?folder=" + folder.id} className="rounded-xl border border-slate-200 p-3">
              <FolderIcon fill={folder.color || "gray"} strokeWidth={0} className="size-8" />
              <p className="truncate font-medium">{folder.name}</p>
              <p className="text-sm text-slate-500">{contacts.filter((contact) => contact.folder_id === folder.id).length}</p>
            </Link>
          ))}
          <div className="rounded-xl border border-slate-200 p-3">
            <FolderIcon fill="#16a34a" strokeWidth={0} className="size-8" />
            <p className="truncate font-medium">{t("Без папки")}</p>
            <p className="text-sm text-slate-500">{contacts.filter((contact) => !contact.folder_id).length}</p>
          </div>
        </div>
      </div>

      <div className="card">
        <Link to="/contacts" className="subtitle flex items-center gap-1">{t("Контакты")} <ChevronRight className="text-accent" /></Link>
        <label className="search mt-3">
          <Search />
          <input value={search} onChange={(e) => setSearch(e.target.value)} placeholder={t("Поиск по имени")} />
        </label>
        {list.length === 0 && <p className="mt-3">{t("Контактов нет")}</p>}
        {list.map((contact) => (
          <Link key={contact.id} to={"/contacts/" + contact.id} className="mt-3 flex items-center gap-3">
            <p className="avatar bg-page text-slate-500">{contact.name[0]}</p>
            <p className="truncate">{contact.name}</p>
          </Link>
        ))}
      </div>
    </div>
  );
}
