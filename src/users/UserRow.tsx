import { Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { showDate } from "../lib/format";
import type { User } from "../types";

export default function UserRow({ user, isMe }: { user: User; isMe: boolean }) {
  const { t } = useTranslation();

  let roleText = t("Пользователь");
  let roleColor = "bg-slate-200 text-slate-600";
  if (isMe) {
    roleText = t("Владелец");
    roleColor = "bg-ink text-white";
  }

  return (
    <div className="row contact-row">
      <div className="col-span-2 flex min-w-0 items-center gap-3 md:col-span-1">
        <p className="avatar">{user.name[0]}</p>
        <div className="min-w-0">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-sm text-slate-500">{user.email}</p>
        </div>
      </div>
      <p><span className={"pill " + roleColor}>{roleText}</span></p>
      <p className="text-right md:text-left">{showDate(user.created_at)}</p>
      <p><span className="pill bg-green-100 text-green-700"><span className="size-1.5 rounded-full bg-green-600"></span>{t("Активный")}</span></p>
      {isMe && <Link to="/profile" title={t("Изменить")} className="icon-button ml-auto"><Pencil /></Link>}
    </div>
  );
}
