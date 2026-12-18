import { useState } from "react";
import { Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts } from "../api/debts";
import { getFolders } from "../api/folders";
import type { Debt, Folder } from "../types";
import FolderCard from "./FolderCard";
import FolderForm from "./FolderForm";

export default function Folders() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { data: folders } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="title">{t("Папки")}</h1>
        <button onClick={() => setOpen(true)} className="button"><Plus /> {t("Добавить папку")}</button>
      </div>

      {folders?.length === 0 && <p>{t("Папок пока нет")}</p>}
      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {folders?.map((folder) => <FolderCard key={folder.id} folder={folder} debts={debts.filter((debt) => debt.folder_id === folder.id)} />)}
      </div>

      {open && <FolderForm onClose={() => setOpen(false)} />}
    </div>
  );
}
