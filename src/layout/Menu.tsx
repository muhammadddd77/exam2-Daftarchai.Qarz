import { Archive, Banknote, ChevronRight, Folder, LayoutDashboard, Settings, UserRound, Users } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { NavLink } from "react-router";
import { getUser } from "../api/user";
import type { User } from "../types";

export default function Menu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { t } = useTranslation();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });

  return (
    <nav onClick={onClose} className={open ? "menu" : "menu small"}>
      <div className="mb-5 flex items-center gap-3">
        <img src="/logo.svg" alt="Debt Tracker" className="size-9" />
        <span className="font-semibold">Debt Tracker</span>
      </div>

      <NavLink to="/debts" title={t("Долги")} className="menu-link"><Banknote /> <span>{t("Долги")}</span></NavLink>
      <NavLink to="/" title={t("Панель управления")} className="menu-link"><LayoutDashboard /> <span>{t("Панель управления")}</span></NavLink>
      <NavLink to="/archive" title={t("Архив")} className="menu-link"><Archive /> <span>{t("Архив")}</span></NavLink>
      <NavLink to="/contacts" title={t("Контакты")} className="menu-link"><Users /> <span>{t("Контакты")}</span></NavLink>
      <NavLink to="/folders" title={t("Папки")} className="menu-link"><Folder /> <span>{t("Папки")}</span></NavLink>
      <NavLink to="/users" title={t("Пользователи")} className="menu-link"><UserRound /> <span>{t("Пользователи")}</span></NavLink>
      <NavLink to="/settings" title={t("Настройки")} className="menu-link"><Settings /> <span>{t("Настройки")}</span></NavLink>

      <NavLink to="/profile" title={t("Профиль")} className="mt-auto flex items-center gap-3 rounded-none border-t border-slate-200 pt-3">
        <p className="avatar">{user?.name[0]}</p>
        <span className="min-w-0 flex-1">
          <p className="truncate font-medium">{user?.name}</p>
          <p className="text-sm text-slate-500">{t("Владелец")}</p>
        </span>
        <span><ChevronRight /></span>
      </NavLink>
    </nav>
  );
}
