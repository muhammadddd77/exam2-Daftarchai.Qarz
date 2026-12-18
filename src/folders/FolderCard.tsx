import { useState } from "react";
import { ArrowRight, Folder as FolderIcon, SquarePen, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { deleteFolder } from "../api/folders";
import Actions from "../layout/Actions";
import { showMoney, sumLeft } from "../lib/format";
import type { Debt, Folder } from "../types";
import FolderForm from "./FolderForm";

export default function FolderCard({ folder, debts }: { folder: Folder; debts: Debt[] }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const theyOwe = sumLeft(debts, "they_owe_me");
  const iOwe = sumLeft(debts, "i_owe_them");

  const mutation = useMutation({
    mutationFn: deleteFolder,
    onSuccess: () => queryClient.invalidateQueries(),
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить папку? Контакты останутся"))) mutation.mutate(folder.id);
  }

  return (
    <div className="card">
      <div className="mb-5 flex items-center">
        <p className="rounded-2xl bg-page p-3"><FolderIcon fill={folder.color || "gray"} stroke="none" className="size-9" /></p>
        <h2 className="subtitle mx-3 flex-1 truncate">{folder.name}</h2>
        <Actions>
          <button onClick={() => setOpen(true)}><SquarePen /> {t("Редактировать")}</button>
          <button onClick={onDelete} className="text-red-600"><Trash2 /> {t("Удалить")}</button>
        </Actions>
      </div>

      <p className="flex justify-between">{t("Чистый итог")} <b>{showMoney(theyOwe - iOwe)}</b></p>
      <p className="mt-2 flex justify-between">{t("Мне должны")} <b className="text-green-600">{showMoney(theyOwe)}</b></p>
      <p className="mt-2 flex justify-between">{t("Я должен")} <b className="text-red-500">{showMoney(0 - iOwe)}</b></p>
      <Link to={"/debts?folder=" + folder.id} title={t("Долги")} className="icon-button mt-3 ml-auto block w-fit"><ArrowRight /></Link>

      {open && <FolderForm folder={folder} onClose={() => setOpen(false)} />}
    </div>
  );
}
