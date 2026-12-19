import { useState } from "react";
import type { CSSProperties } from "react";
import { ArrowRight, Folder as FolderIcon, SquarePen, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { deleteFolder } from "../api/folders";
import Actions from "../layout/Actions";
import { getNet, getPercent, showMoney, sumLeft } from "../lib/format";
import type { Debt, Folder } from "../types";
import FolderForm from "./FolderForm";
import { showToast } from "../design/components/toast";

export default function FolderCard({ folder, debts }: { folder: Folder; debts: Debt[] }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const theyOwe = sumLeft(debts, "they_owe_me");
  const iOwe = sumLeft(debts, "i_owe_them");
  const total = getNet(debts);
  const color = folder.color || "gray";
  let greenPercent = 0;
  let redPercent = 0;
  if (theyOwe + iOwe > 0) {
    greenPercent = getPercent(theyOwe, theyOwe + iOwe);
    redPercent = 100 - greenPercent;
  }

  const mutation = useMutation({
    mutationFn: deleteFolder,
    onSuccess: () => {
      queryClient.invalidateQueries();
      showToast(t("Удалено"));
    },
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить папку? Контакты останутся"))) mutation.mutate(folder.id);
  }

  return (
    <div style={{ "--color": color } as CSSProperties} className="card relative overflow-hidden">
      <div className="folder-stripe"></div>

      <div className="mb-5 flex items-center">
        <div className="folder-icon">
          <div className="folder-icon-bg"></div>
          <FolderIcon fill={color} stroke="none" className="relative size-8" />
        </div>
        <h2 className="subtitle folder-title">{folder.name}</h2>
        <Actions>
          <button onClick={() => setOpen(true)}><SquarePen /> {t("Редактировать")}</button>
          <button onClick={onDelete} className="text-red-600"><Trash2 /> {t("Удалить")}</button>
        </Actions>
      </div>

      <p className="text-sm text-slate-500">{t("Чистый итог")}</p>
      <p className={total < 0 ? "folder-total folder-total--minus" : "folder-total folder-total--plus"}>{showMoney(total)}</p>

      <div className="folder-bar">
        <div style={{ "--percent": greenPercent + "%" } as CSSProperties} className="folder-bar-green"></div>
        <div style={{ "--percent": redPercent + "%" } as CSSProperties} className="folder-bar-red"></div>
      </div>

      <div className="folder-sums">
        <p><span className="text-slate-500">{t("Мне должны")}</span><br /><b className="text-green-600">{showMoney(theyOwe)}</b></p>
        <p className="text-right"><span className="text-slate-500">{t("Я должен")}</span><br /><b className="text-red-500">{showMoney(0 - iOwe)}</b></p>
      </div>

      <div className="folder-footer">
        <p className="text-sm text-slate-500">{t("Долги")}: <b className="text-main">{debts.length}</b></p>
        <Link to={"/debts?folder=" + folder.id} title={t("Долги")} aria-label={t("Долги")} className="icon-button"><ArrowRight /></Link>
      </div>

      {open && <FolderForm folder={folder} onClose={() => setOpen(false)} />}
    </div>
  );
}
