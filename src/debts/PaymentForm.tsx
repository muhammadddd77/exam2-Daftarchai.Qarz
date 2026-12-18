import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { postPayment } from "../api/debts";
import { showMoney } from "../lib/format";

export default function PaymentForm({ id, left, onSave }: { id: string; left: number; onSave?: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset } = useForm<{ amount: number }>();

  const mutation = useMutation({
    mutationFn: (form: object) => postPayment(id, form),
    onSuccess: () => {
      queryClient.invalidateQueries();
      reset();
      onSave?.();
    },
  });

  return (
    <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="grid gap-4">
      <p>{t("Осталось")}: <b>{showMoney(left)}</b></p>
      <label>
        {t("Сумма платежа")}, TJS
        <input {...register("amount", { valueAsNumber: true })} type="number" step="0.01" min="0.01" max={left.toFixed(2)} required />
      </label>
      {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
      <button disabled={mutation.isPending} className="button">{t("Добавить платёж")}</button>
    </form>
  );
}
