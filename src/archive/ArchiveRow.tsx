import { useState } from "react";
import { CircleCheck, RotateCcw, SquarePen, Trash2 } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { deleteDebt, getPayments, patchDebt } from "../api/debts";
import DebtForm from "../debts/DebtForm";
import Actions from "../layout/Actions";
import { showDate, showMoney } from "../lib/format";
import type { Debt } from "../types";
import { showToast } from "../design/components/toast";
import Avatar from "../design/components/Avatar";
import Badge from "../design/components/Badge";

export default function ArchiveRow({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState(false);

  const isOwedToMe = debt.direction === "they_owe_me";
  let sign = "−";
  if (isOwedToMe) sign = "+";

  const restore = useMutation({
    mutationFn: async () => {
      const payments = await getPayments(debt.id);
      let status = "pending";
      if (payments.length > 0) status = "partial";
      await patchDebt(debt.id, { status });
    },
    onSuccess: () => {
      queryClient.invalidateQueries();
      showToast(t("Сохранено"));
    },
    onError: () => alert(t("Не удалось сохранить")),
  });

  const remove = useMutation({
    mutationFn: deleteDebt,
    onSuccess: () => {
      queryClient.invalidateQueries();
      showToast(t("Удалено"));
    },
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить долг?"))) remove.mutate(debt.id);
  }

  return (
    <div className="row fade-in relative">
      <Link to={"/debts/" + debt.id} className="row-with-icon row-stretch">
        <Avatar name={debt.contact_name} light />
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="text-sm text-slate-500">{showDate(debt.created_at)}</p>
        </div>
      </Link>
      <p className={isOwedToMe ? "archive-amount archive-amount--plus" : "archive-amount archive-amount--minus"}>{sign}{showMoney(debt.amount)}</p>
      <p><Badge tone="green"><CircleCheck className="size-4" /> {t("Закрыто")}</Badge></p>
      <div className="archive-actions">
        <p className="truncate text-slate-500">{debt.description || "—"}</p>
        <Actions>
          <button onClick={() => setEdit(true)}><SquarePen /> {t("Редактировать")}</button>
          <button onClick={() => restore.mutate()} className="text-green-700"><RotateCcw /> {t("Восстановить")}</button>
          <button onClick={onDelete} className="text-red-600"><Trash2 /> {t("Удалить")}</button>
        </Actions>
      </div>

      {edit && <DebtForm debt={debt} onClose={() => setEdit(false)} />}
    </div>
  );
}
