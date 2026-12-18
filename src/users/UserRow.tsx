import { Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { showDate } from "../lib/format";
import type { User } from "../types";

export default function UserRow({ user, isMe }: { user: User; isMe: boolean }) {
  const { t } = useTranslation();

  return (
    <div className="row contact-row">
      <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-span-1">
        <p className="avatar">{user.name[0]}</p>
        <div className="min-w-0">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-sm text-slate-500">{user.email}</p>
        </div>
      </div>
      <p>{isMe ? t("Владелец") : t("Пользователь")}</p>
      <p className="text-right md:text-left">{showDate(user.created_at)}</p>
      <p><span className="rounded-full bg-green-100 px-3 py-1 text-sm font-medium text-green-700">{t("Активный")}</span></p>
      {isMe && <Link to="/profile" title={t("Изменить")} className="icon-button ml-auto"><Pencil /></Link>}
    </div>
  );
}
