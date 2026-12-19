import { useState } from "react";
import { Folder as FolderIcon, Plus } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts } from "../api/debts";
import { getFolders } from "../api/folders";
import type { Debt, Folder } from "../types";
import FolderCard from "./FolderCard";
import FolderForm from "./FolderForm";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";
import Button from "../design/components/Button";
import Skeleton from "../design/components/Skeleton";

export default function Folders() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { data: folders, isError } = useQuery<Folder[]>({ queryKey: ["folders"], queryFn: getFolders });
  const { data: debts = [] } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!folders) return <Skeleton className="h-64" />;

  return (
    <div className="grid gap-4">
      <div className="page-header">
        <h1 className="title">{t("Папки")}</h1>
        <Button onClick={() => setOpen(true)}><Plus /> {t("Добавить папку")}</Button>
      </div>

      {folders.length === 0 && <Card><EmptyState icon={FolderIcon} text={t("Папок пока нет")} /></Card>}
      <div className="folder-grid">
        {folders.map((folder) => <FolderCard key={folder.id} folder={folder} debts={debts.filter((debt) => debt.folder_id === folder.id)} />)}
      </div>

      {open && <FolderForm onClose={() => setOpen(false)} />}
    </div>
  );
}
