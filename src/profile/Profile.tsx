import { useForm } from "react-hook-form";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getUser, patchUser } from "../api/user";
import Logout from "../layout/Logout";
import { showDate } from "../lib/format";
import type { User } from "../types";

export default function Profile() {
  const { t } = useTranslation();
  const queryClient = useQueryClient();
  const { data: user, isError } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });
  const { register, handleSubmit } = useForm({ values: { name: user?.name || "" } });

  const mutation = useMutation({
    mutationFn: patchUser,
    onSuccess: () => queryClient.invalidateQueries(),
  });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!user) return <p>{t("Загрузка")}</p>;

  return (
    <div className="grid max-w-xl gap-4">
      <h1 className="title">{t("Профиль")}</h1>

      <form onSubmit={handleSubmit((form) => mutation.mutate(form))} className="card grid gap-4">
        <p className="flex flex-wrap justify-between gap-x-4">Email <b className="min-w-0 break-words">{user.email}</b></p>
        <p className="flex flex-wrap justify-between gap-x-4">{t("Дата регистрации")} <b>{showDate(user.created_at)}</b></p>
        <label>
          {t("Имя")}
          <input {...register("name")} required maxLength={120} />
        </label>
        <button disabled={mutation.isPending} className="button">{t("Сохранить")}</button>
        {mutation.isSuccess && <p>{t("Сохранено")}</p>}
        {mutation.isError && <p className="error">{t("Не удалось сохранить")}</p>}
        <Logout />
      </form>
    </div>
  );
}