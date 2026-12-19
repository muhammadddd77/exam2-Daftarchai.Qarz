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

export default function ArchiveRow({ debt }: { debt: Debt }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const [edit, setEdit] = useState(false);

  let amountColor = "text-red-600";
  let sign = "−";
  if (debt.direction === "they_owe_me") {
    amountColor = "text-green-700";
    sign = "+";
  }

  const restore = useMutation({
    mutationFn: async () => {
      const payments = await getPayments(debt.id);
      let status = "pending";
      if (payments.length > 0) status = "partial";
      await patchDebt(debt.id, { status });
    },
    onSuccess: () => queryClient.invalidateQueries(),
    onError: () => alert(t("Не удалось сохранить")),
  });

  const remove = useMutation({
    mutationFn: deleteDebt,
    onSuccess: () => queryClient.invalidateQueries(),
    onError: () => alert(t("Не удалось удалить")),
  });

  function onDelete() {
    if (confirm(t("Удалить долг?"))) remove.mutate(debt.id);
  }

  return (
    <div className="row fade-in relative">
      <Link to={"/debts/" + debt.id} className="flex min-w-0 items-center gap-3 after:absolute after:inset-0">
        <p className="avatar light">{debt.contact_name[0]}</p>
        <div className="min-w-0">
          <p className="truncate font-medium">{debt.contact_name}</p>
          <p className="text-sm text-slate-500">{showDate(debt.created_at)}</p>
        </div>
      </Link>
      <p className={"truncate text-right font-semibold md:text-left " + amountColor}>{sign}{showMoney(debt.amount)}</p>
      <p className="pill justify-self-start bg-slate-200 text-slate-500"><CircleCheck className="size-4" /> {t("Закрыто")}</p>
      <div className="relative z-10 flex min-w-0 items-center justify-end gap-2 md:justify-between">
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
