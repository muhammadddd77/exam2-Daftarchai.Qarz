import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getUser, patchUser } from "../api/user";
import type { User } from "../types";

export default function Profile() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });
  const { register, handleSubmit } = useForm({ values: { name: user?.name || "" } });

  const mutation = useMutation({
    mutationFn: patchUser,
    onSuccess: () => queryClient.invalidateQueries(),
  });

  return (
    <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="grid max-w-md gap-4">
      <h1 className="title">{t("Профиль")}</h1>
      <p>{user?.email}</p>
      <label>
        {t("Имя")}
        <input {...register("name")} required maxLength={120} />
      </label>
      <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
      {mutation.isSuccess && <p>{t("Сохранено")}</p>}
      {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
    </form>
  );
}
