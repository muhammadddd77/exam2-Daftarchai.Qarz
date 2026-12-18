import { useForm } from "react-hook-form";
import { useMutation, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { patchUser } from "../api/user";
import ModalTitle from "../layout/ModalTitle";
import type { User } from "../types";

export default function ProfileForm({ user, onClose }: { user: User; onClose: () => void }) {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { register, handleSubmit } = useForm({ defaultValues: { name: user.name } });

  const mutation = useMutation({
    mutationFn: patchUser,
    onSuccess: () => {
      queryClient.invalidateQueries();
      onClose();
    },
  });

  return (
    <div className="modal">
      <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="modal-form">
        <ModalTitle title={t("Мои данные")} onClose={onClose} />

        <div className="card">
          <label>
            {t("Имя")} *
            <input {...register("name")} required maxLength={120} />
          </label>
        </div>

        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <div className="modal-buttons">
          <button type="button" onClick={onClose} className="button white">{t("Отмена")}</button>
          <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        </div>
      </form>
    </div>
  );
}
