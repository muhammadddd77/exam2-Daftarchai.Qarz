import { useEffect, useState } from "react";
import { Maximize, Menu, Minimize, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import { useLocation } from "react-router";
import DebtForm from "../../debts/DebtForm";
import Account from "../../layout/Account";
import Language from "../../layout/Language";
import Notifications from "../../layout/Notifications";

const titles: { [path: string]: string } = {
  "/": "Панель управления",
  "/debts": "Долги",
  "/archive": "Архив",
  "/contacts": "Контакты",
  "/folders": "Папки",
  "/users": "Пользователи",
  "/profile": "Профиль",
  "/terms": "Условия",
  "/privacy": "Конфиденциальность",
};

export default function Topbar({ onMenu }: { onMenu: () => void }) {
  const { t } = useTranslation();
  const { pathname } = useLocation();
  const [open, setOpen] = useState(false);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const canFullscreen = "requestFullscreen" in document.documentElement;

  useEffect(() => {
    function handleChange() {
      setIsFullscreen(Boolean(document.fullscreenElement));
    }

    document.addEventListener("fullscreenchange", handleChange);
    return () => document.removeEventListener("fullscreenchange", handleChange);
  }, []);

  function handleFullscreen() {
    if (document.fullscreenElement) document.exitFullscreen();
    else document.documentElement.requestFullscreen();
  }

  let fullscreenLabel = t("На весь экран");
  if (isFullscreen) fullscreenLabel = t("Выйти из полноэкранного режима");

  let title = titles["/" + pathname.split("/")[1]] || "";
  if (pathname.startsWith("/debts/")) title = "Долг";

  return (
    <>
      <header className="header">
        <button onClick={onMenu} title={t("Меню")} aria-label={t("Меню")} className="icon-button"><Menu /></button>
        <h1 className="mr-auto truncate text-lg font-semibold">{t(title)}</h1>
        <div className="hidden sm:block"><Language /></div>
        {canFullscreen && (
          <button onClick={handleFullscreen} title={fullscreenLabel} aria-label={fullscreenLabel} className="icon-button">
            {isFullscreen ? <Minimize /> : <Maximize />}
          </button>
        )}
        <Notifications />
        <button onClick={() => setOpen(true)} title={t("Добавить долг")} aria-label={t("Добавить долг")} className="button orange mx-1 size-11 p-0 sm:h-10 sm:w-auto sm:px-4">
          <Plus /> <span className="hidden sm:block">{t("Добавить долг")}</span>
        </button>
        <Account />
      </header>

      {open && <DebtForm onClose={() => setOpen(false)} />}
    </>
  );
}
