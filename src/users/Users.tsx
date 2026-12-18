import { Pencil } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getUser } from "../api/user";
import { showDate } from "../lib/format";
import type { User } from "../types";

export default function Users() {
  const { t } = useTranslation();
  const { data: user, isError } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!user) return <p>{t("Загрузка")}</p>;

  return (
    <div className="grid gap-4">
      <h1 className="title">{t("Пользователи")}</h1>

      <div className="card">
        <div className="row contact-row head">
          <p>{t("Имя пользователя")}</p>
          <p>{t("Роль")}</p>
          <p>{t("Дата регистрации")}</p>
          <p>{t("Статус")}</p>
          <p className="text-right">{t("Действия")}</p>
        </div>

        <div className="row contact-row">
          <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-span-1">
            <p className="avatar">{user.name[0]}</p>
            <div className="min-w-0">
              <p className="truncate font-medium">{user.name}</p>
              <p className="truncate text-sm text-slate-500">{user.email}</p>
            </div>
          </div>
          <p>{t("Владелец")}</p>
          <p className="text-right md:text-left">{showDate(user.created_at)}</p>
          <p><span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">{t("Активный")}</span></p>
          <Link to="/profile" title={t("Изменить")} className="icon-button ml-auto"><Pencil /></Link>
        </div>
      </div>
    </div>
  );
}