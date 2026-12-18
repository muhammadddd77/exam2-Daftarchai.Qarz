import { ChevronRight, Folder as FolderIcon } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getContacts } from "../api/contacts";
import { getFolders } from "../api/folders";
import type { Contact, Folder } from "../types";

export default function SidePanel() {
  const { t } = useTranslation();
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: contacts } = useQuery<Contact[]>({ queryKey: ["contacts"], queryFn: getContacts });

  return (
    <div className="grid content-start gap-4">
      <div className="card">
        <Link to="/folders" className="subtitle flex items-center gap-1">{t("Папки")} <ChevronRight className="text-accent" /></Link>
        {folders?.length === 0 && <p className="mt-3">{t("Папок пока нет")}</p>}
        <div className="mt-3 grid grid-cols-2 gap-3">
          {folders?.map((folder) => (
            <div key={folder.id} className="rounded-xl border border-slate-200 p-3">
              <FolderIcon fill={folder.color || "gray"} strokeWidth={0} className="size-8" />
              <p className="truncate font-medium">{folder.name}</p>
              <p className="text-sm text-slate-500">{contacts?.filter((contact) => contact.folder_id === folder.id).length}</p>
            </div>
          ))}
        </div>
      </div>

      <div className="card">
        <Link to="/contacts" className="subtitle flex items-center gap-1">{t("Контакты")} <ChevronRight className="text-accent" /></Link>
        {contacts?.length === 0 && <p className="mt-3">{t("Контактов нет")}</p>}
        {contacts?.map((contact) => (
          <div key={contact.id} className="mt-3 flex items-center gap-3">
            <p className="avatar bg-page text-slate-500">{contact.name[0]}</p>
            <p className="truncate">{contact.name}</p>
          </div>
        ))}
      </div>
    </div>
  );
}
