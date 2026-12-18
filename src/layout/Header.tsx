import { useState } from "react";
import { Maximize, Menu, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import DebtForm from "../debts/DebtForm";
import Theme from "../theme/Theme";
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
      <header className="sticky top-0 z-20 flex items-center gap-1 bg-page/80 p-3 backdrop-blur sm:gap-3 md:px-8">
        <button onClick={onMenu} title={t("Меню")} className="icon-button mr-auto"><Menu /></button>
        <Language />
        <Theme />
        <SyncStatus />
        <Notifications />
        <button onClick={fullScreen} title={t("Полный экран")} className="icon-button hidden sm:block"><Maximize /></button>
        <Account />
        <button onClick={() => setOpen(true)} title={t("Добавить долг")} className="button orange px-3">
          <Plus /> <span className="hidden lg:block">{t("Добавить долг")}</span>
        </button>
      </header>

      {open && <DebtForm onClose={() => setOpen(false)} />}
    </>
  );
}
