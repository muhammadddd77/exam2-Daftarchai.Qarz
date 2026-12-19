import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchDebt } from "../api/debts";
import { AmountCalc } from "../layout/Calculator";
import { showMoney } from "../lib/format";
import type { Debt } from "../types";
import { showToast } from "../design/components/toast";
import Button from "../design/components/Button";

export default function IncreaseForm({ debt, onSave }: { debt: Debt; onSave: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { register, handleSubmit, setValue } = useForm<{ amount: number }>();

  const mutation = useMutation({
    mutationFn: (amount: number) => patchDebt(debt.id, { amount: Number((debt.amount + amount).toFixed(2)) }),
    onSuccess: () => {
      queryClient.invalidateQueries();
      showToast(t("Сохранено"));
      onSave();
    },
  });

  return (
    <form onSubmit={handleSubmit((form) => mutation.mutate(form.amount))} className="grid gap-4">
      <p>{t("Долг")}: <b>{showMoney(debt.amount)}</b></p>
      <label>
        {t("Сумма")}, TJS
        <div className="relative">
          <input {...register("amount", { valueAsNumber: true })} type="number" step="0.01" min="0.01" required />
          <AmountCalc onApply={(amount) => setValue("amount", amount)} />
        </div>
      </label>
      {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
      <Button disabled={mutation.isPending}>{t("Увеличить долг")}</Button>
    </form>
  );
}
