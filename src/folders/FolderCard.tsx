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
  const total = theyOwe - iOwe;
  const color = folder.color || "gray";

  let greenPercent = 0;
  let redPercent = 0;
  if (theyOwe + iOwe > 0) {
    greenPercent = (theyOwe / (theyOwe + iOwe)) * 100;
    redPercent = 100 - greenPercent;
  }

  let totalColor = "text-green-600";
  if (total < 0) totalColor = "text-red-500";

  const mutation = useMutation({
    mutationFn: deleteFolder,
    onSuccess: () => queryClient.invalidateQueries(),
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить папку? Контакты останутся"))) mutation.mutate(folder.id);
  }

  return (
    <div className="card relative overflow-hidden">
      <div style={{ background: color }} className="absolute inset-x-0 top-0 h-1.5"></div>

      <div className="mb-5 flex items-center">
        <div className="relative grid size-14 place-items-center overflow-hidden rounded-xl">
          <div style={{ background: color }} className="absolute inset-0 opacity-15"></div>
          <FolderIcon fill={color} stroke="none" className="relative size-8" />
        </div>
        <h2 className="subtitle mx-3 flex-1 truncate">{folder.name}</h2>
        <Actions>
          <button onClick={() => setOpen(true)}><SquarePen /> {t("Редактировать")}</button>
          <button onClick={onDelete} className="text-red-600"><Trash2 /> {t("Удалить")}</button>
        </Actions>
      </div>

      <p className="text-sm text-slate-500">{t("Чистый итог")}</p>
      <p className={"text-3xl font-semibold " + totalColor}>{showMoney(total)}</p>

      <div className="mt-4 flex h-1.5 bg-slate-200">
        <div style={{ width: greenPercent + "%" }} className="h-1.5 bg-green-600"></div>
        <div style={{ width: redPercent + "%" }} className="h-1.5 bg-red-500"></div>
      </div>

      <div className="mt-3 flex justify-between text-sm">
        <p><span className="text-slate-500">{t("Мне должны")}</span><br /><b className="text-green-600">{showMoney(theyOwe)}</b></p>
        <p className="text-right"><span className="text-slate-500">{t("Я должен")}</span><br /><b className="text-red-500">{showMoney(0 - iOwe)}</b></p>
      </div>

      <div className="mt-5 flex items-center justify-between border-t border-slate-200 pt-3">
        <p className="text-sm text-slate-500">{t("Долги")}: <b className="text-main">{debts.length}</b></p>
        <Link to={"/debts?folder=" + folder.id} title={t("Долги")} className="icon-button"><ArrowRight /></Link>
      </div>

      {open && <FolderForm folder={folder} onClose={() => setOpen(false)} />}
    </div>
  );
}
