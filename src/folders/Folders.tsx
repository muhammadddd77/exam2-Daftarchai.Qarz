import { useState } from "react";
import { Folder as FolderIcon, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts } from "../api/debts";
import { getFolders } from "../api/folders";
import Empty from "../layout/Empty";
import type { Debt, Folder } from "../types";
import FolderCard from "./FolderCard";
import FolderForm from "./FolderForm";

export default function Folders() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { data: folders, isError } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!folders) return <p>{t("Загрузка")}</p>;

  return (
    <div className="grid gap-4">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <h1 className="title">{t("Папки")}</h1>
        <button onClick={() => setOpen(true)} className="button"><Plus /> {t("Добавить папку")}</button>
      </div>

      {folders.length === 0 && <div className="card"><Empty icon={FolderIcon} text={t("Папок пока нет")} /></div>}
      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3 2xl:grid-cols-4">
        {folders.map((folder) => <FolderCard key={folder.id} folder={folder} debts={debts.filter((debt) => debt.folder_id === folder.id)} />)}
      </div>

      {open && <FolderForm onClose={() => setOpen(false)} />}
    </div>
  );
}
