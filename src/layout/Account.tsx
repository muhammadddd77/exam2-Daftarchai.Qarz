import { UserRound } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { getUser } from "../api/user";
import ThemeSwitch from "../theme/ThemeSwitch";
import type { User } from "../types";
import Logout from "./Logout";
import Button from "../design/components/Button";

export default function Account() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });

  return (
    <>
      <button popoverTarget="profile" title={t("Профиль")} aria-label={t("Профиль")} className="avatar">{user?.name[0]}</button>

      <div popover="auto" id="profile" className="dropdown">
        <p className="truncate font-semibold">{user?.name}</p>
        <p className="truncate text-sm text-slate-500">{user?.email}</p>
        <div className="mt-4 flex items-center justify-between">
          <p>{t("Тема")}</p>
          <ThemeSwitch />
        </div>
        <div className="mt-4 grid gap-2">
          <Button popoverTarget="profile" onClick={() => navigate("/profile")} color="white"><UserRound /> {t("Мой профиль")}</Button>
          <Logout />
        </div>
      </div>
    </>
  );
}
