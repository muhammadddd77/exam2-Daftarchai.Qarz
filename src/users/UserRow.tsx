import { Pencil } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { showDate } from "../lib/format";
import type { User } from "../types";
import Avatar from "../design/components/Avatar";
import Badge from "../design/components/Badge";

export default function UserRow({ user, isMe }: { user: User; isMe: boolean }) {
  const { t } = useTranslation();

  let roleText = t("Пользователь");
  let roleTone: "gray" | "amber" = "gray";
  if (isMe) {
    roleText = t("Владелец");
    roleTone = "amber";
  }

  return (
    <div className="row contact-row">
      <div className="row-with-icon row-with-icon--wide">
        <Avatar name={user.name} />
        <div className="min-w-0">
          <p className="truncate font-medium">{user.name}</p>
          <p className="truncate text-sm text-slate-500">{user.email}</p>
        </div>
      </div>
      <p><Badge tone={roleTone}>{roleText}</Badge></p>
      <p className="text-right md:text-left">{showDate(user.created_at)}</p>
      <p><Badge tone="green"><span className="size-1.5 rounded-full bg-green-600"></span>{t("Активный")}</Badge></p>
      {isMe && <Link to="/profile" title={t("Изменить")} aria-label={t("Изменить")} className="icon-button ml-auto"><Pencil /></Link>}
    </div>
  );
}
