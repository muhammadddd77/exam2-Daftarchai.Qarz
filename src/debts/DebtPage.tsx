import { useState } from "react";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate, useParams } from "react-router";
import { deleteDebt, getDebts } from "../api/debts";
import type { Debt } from "../types";
import DebtForm from "./DebtForm";
import DebtRow from "./DebtRow";
import Payments from "./Payments";

export default function DebtPage() {
  const { t } = useTranslation();
  const { id = "" } = useParams();
  const navigate = useNavigate();
  const queryClient = useQueryClient();
  const [open, setOpen] = useState(false);
  const { data: debts } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  const mutation = useMutation({
    mutationFn: deleteDebt,
    onSuccess: () => {
      navigate("/debts");
      queryClient.invalidateQueries();
    },
    onError: () => alert(t("Не удалось удалить")),
  });

  const debt = debts?.find((item) => item.id === id);
  if (!debts) return <p>{t("Загрузка")}</p>;
  if (!debt) return <p>{t("Долг не найден")}</p>;

  function onDelete() {
    if (confirm(t("Удалить долг?"))) mutation.mutate(id);
  }

  return (
    <div className="grid max-w-3xl gap-4">
      <h1 className="title">{t("Долг")}</h1>
      <div className="card">
        <DebtRow debt={debt} />
      </div>

      <Payments debt={debt} />

      <div className="flex gap-6">
        <button onClick={() => setOpen(true)} className="link">{t("Изменить долг")}</button>
        <button onClick={onDelete} className="text-red-600">{t("Удалить долг")}</button>
      </div>

      {open && <DebtForm debt={debt} onClose={() => setOpen(false)} />}
    </div>
  );
}