import { useState } from "react";
import { ChevronRight, FileText, Pencil, ShieldCheck, UserRound, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import { getUser } from "../api/user";
import { LanguageCard } from "../layout/Language";
import { Logout } from "../layout/Account";
import { showDate } from "../lib/format";
import Theme from "../theme/Theme";
import type { User } from "../types";
import ProfileForm from "./ProfileForm";
import Card from "../design/components/Card";
import Button from "../design/components/Button";
import Skeleton from "../design/components/Skeleton";
import Avatar from "../design/components/Avatar";

export default function Profile() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const { data: user, isError } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!user) return <Skeleton className="h-64" />;

  return (
    <div className="grid items-start gap-4 xl:grid-cols-3">
      <div className="grid gap-4 xl:col-span-2">
        <Card>
          <h1 className="subtitle">{t("Мои данные")}</h1>
          <div className="mt-6 flex flex-wrap items-center gap-6">
            <Avatar name={user.name} className="size-24 text-4xl" />
            <div className="min-w-0">
              <p className="title truncate">{user.name}</p>
              <p className="mt-2 w-fit rounded-full bg-accent/15 px-3 py-1 text-sm font-semibold text-amber-700">{t("Владелец")}</p>
              <p className="mt-2 truncate text-sm text-slate-500">{user.email}</p>
              <p className="text-sm text-slate-500">{t("Дата регистрации")}: {showDate(user.created_at)}</p>
              <div className="mt-4 flex flex-wrap gap-3">
                <Button onClick={() => setOpen(true)} color="white"><Pencil /> {t("Редактировать")}</Button>
                <Logout />
              </div>
            </div>
          </div>
        </Card>

        <div className="grid gap-4 md:grid-cols-2">
          <Link to="/contacts" className="card flex items-center gap-4">
            <p className="icon-box bg-green-100 text-green-600"><Users /></p>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t("Контакты")}</p>
              <p className="truncate text-sm text-slate-500">{t("Просмотр и управление контактами")}</p>
            </div>
            <ChevronRight />
          </Link>
          <Link to="/users" className="card flex items-center gap-4">
            <p className="icon-box bg-cyan-500/10 text-cyan-500"><UserRound /></p>
            <div className="min-w-0 flex-1">
              <p className="font-semibold">{t("Пользователи")}</p>
              <p className="truncate text-sm text-slate-500">{t("Данные пользователя")}</p>
            </div>
            <ChevronRight />
          </Link>
        </div>

        <Theme />
        <LanguageCard />
      </div>

      <Card className="grid gap-4">
        <Link to="/terms" className="flex items-center gap-3 border-b border-slate-200 pb-4"><FileText className="text-accent" /> <span className="flex-1">{t("Условия")}</span> <ChevronRight /></Link>
        <Link to="/privacy" className="flex items-center gap-3"><ShieldCheck className="text-accent" /> <span className="flex-1">{t("Конфиденциальность")}</span> <ChevronRight /></Link>
      </Card>

      {open && <ProfileForm user={user} onClose={() => setOpen(false)} />}
    </div>
  );
}
