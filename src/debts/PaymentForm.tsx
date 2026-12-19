import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { postPayment } from "../api/debts";
import { AmountCalc } from "../layout/Calculator";
import { inputDate, showMoney } from "../lib/format";
import { showToast } from "../design/components/toast";
import Button from "../design/components/Button";

type PaymentFormData = { amount: number; note: string; paid_at: string };

export default function PaymentForm({ id, left, onSave }: { id: string; left: number; onSave?: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { register, handleSubmit, reset, setValue } = useForm<PaymentFormData>();
  const today = inputDate(new Date().toISOString());

  const mutation = useMutation({
    mutationFn: (form: PaymentFormData) => postPayment(id, { ...form, paid_at: form.paid_at || undefined }),
    onSuccess: () => {
      queryClient.invalidateQueries();
      reset();
      showToast(t("Платёж добавлен"));
      if (onSave) onSave();
    },
  });

  return (
    <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="grid gap-4">
      <p>{t("Осталось")}: <b>{showMoney(left)}</b></p>
      <label>
        {t("Сумма платежа")}, TJS
        <div className="relative">
          <input {...register("amount", { valueAsNumber: true })} type="number" step="0.01" min="0.01" max={left.toFixed(2)} required />
          <AmountCalc onApply={(amount) => setValue("amount", amount)} />
        </div>
      </label>
      <label>
        {t("Дата платежа")}
        <input {...register("paid_at")} type="date" max={today} />
      </label>
      <label>
        {t("Заметка")}
        <input {...register("note")} maxLength={500} />
      </label>
      {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
      <Button disabled={mutation.isPending}>{t("Добавить платёж")}</Button>
    </form>
  );
}
