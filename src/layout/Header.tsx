import { useState } from "react";
import { Menu, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router";
import DebtForm from "../debts/DebtForm";
import Account from "./Account";
import Language from "./Language";
import Notifications from "./Notifications";

const titles: Record<string, string> = {
  "/": "Панель управления",
  "/debts": "Долги",
  "/archive": "Архив",
  "/contacts": "Контакты",
  "/folders": "Папки",
  "/users": "Пользователи",
  "/settings": "Настройки",
  "/profile": "Профиль",
  "/terms": "Условия",
  "/privacy": "Конфиденциальность",
};

export default function Header({ onMenu }: { onMenu: () => void }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);

  let title = titles[pathname] || "";
  if (pathname.startsWith("/debts/")) title = "Долг";
  if (pathname.startsWith("/contacts/")) title = "Контакты";

  return (
    <>
      <header className="header">
        <button onClick={onMenu} title={t("Меню")} className="icon-button"><Menu /></button>
        <h1 className="mr-auto truncate text-lg font-semibold">{t(title)}</h1>
        <div className="hidden sm:block"><Language /></div>
        <Notifications />
        <button onClick={() => setOpen(true)} title={t("Добавить долг")} className="button orange mx-1 size-11 p-0 sm:h-10 sm:w-auto sm:px-4">
          <Plus /> <span className="hidden sm:block">{t("Добавить долг")}</span>
        </button>
        <Account />
      </header>

      {open && <DebtForm onClose={() => setOpen(false)} />}
    </>
  );
}
