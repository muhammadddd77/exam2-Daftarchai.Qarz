import { CircleCheck } from "lucide-react";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchDebt } from "../api/debts";
import useEscape from "../design/components/useEscape";
import { showToast } from "../design/components/toast";
import Button from "../design/components/Button";

export default function CloseDebt({ id, onClose }: { id: string; onClose: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  useEscape(onClose);

  const mutation = useMutation({
    mutationFn: () => patchDebt(id, { status: "paid" }),
    onSuccess: () => {
      queryClient.invalidateQueries();
      onClose();
      showToast(t("Долг закрыт"));
    },
  });

  return (
    <div className="modal center" role="dialog" aria-modal="true" aria-label={t("Закрыть долг")}>
      <div className="grid w-full max-w-lg gap-4 rounded-2xl bg-card p-6 text-center">
        <p className="mx-auto rounded-full bg-green-100 p-5 text-green-600"><CircleCheck /></p>
        <h2 className="subtitle">{t("Закрыть долг")}</h2>
        <p className="text-slate-500">{t("Вы уверены, что хотите закрыть этот долг?")}</p>
        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <div className="grid grid-cols-2 gap-3">
          <Button onClick={onClose} color="white">{t("Отмена")}</Button>
          <Button onClick={() => mutation.mutate()} disabled={mutation.isPending} color="green">{t("Отметить как закрытый")}</Button>
        </div>
      </div>
    </div>
  );
}
