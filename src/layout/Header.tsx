import { useState } from "react";
import { Maximize, Menu, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import DebtForm from "../debts/DebtForm";
import ThemeSwitch from "../theme/ThemeSwitch";
import Account from "./Account";
import Language from "./Language";
import Notifications from "./Notifications";
import SyncStatus from "./SyncStatus";

export default function Header({ onMenu }: { onMenu: () => void }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  function fullScreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      document.documentElement.requestFullscreen();
    }
  }

  return (
    <>
      <header className="sticky top-0 z-20 flex items-center gap-1 bg-page px-3 py-2.5 sm:gap-2 md:px-6">
        <button onClick={onMenu} title={t("Меню")} className="icon-button mr-auto"><Menu /></button>
        <ThemeSwitch />
        <Language />
        <SyncStatus />
        <Notifications />
        <button onClick={fullScreen} title={t("Полный экран")} className="icon-button hidden sm:block"><Maximize /></button>
        <Account />
        <button onClick={() => setOpen(true)} title={t("Добавить долг")} className="button orange hidden px-3 sm:flex">
          <Plus /> <span className="hidden lg:block">{t("Добавить долг")}</span>
        </button>
      </header>

      {open && <DebtForm onClose={() => setOpen(false)} />}
    </>
  );
}
