import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight, Plus } from "lucide-react";
import { useTranslation } from "react-i18next";
import DebtForm from "../debts/DebtForm";

export default function AddButton() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [direction, setDirection] = useState("");

  function onAdd(newDirection: string) {
    setOpen(false);
    setDirection(newDirection);
  }

  return (
    <>
      <div className="add-button">
        {open && (
          <>
            <button onClick={() => onAdd("i_owe_them")} className="add-item">{t("Я должен")} <ArrowUpRight className="text-red-500" /></button>
            <button onClick={() => onAdd("they_owe_me")} className="add-item">{t("Мне должны")} <ArrowDownLeft className="text-green-600" /></button>
          </>
        )}
        <button onClick={() => setOpen(!open)} title={t("Добавить")} aria-label={t("Добавить")} className="rounded-full bg-accent p-3.5 text-black shadow-lg"><Plus /></button>
      </div>

      {direction && <DebtForm direction={direction} onClose={() => setDirection("")} />}
    </>
  );
}
