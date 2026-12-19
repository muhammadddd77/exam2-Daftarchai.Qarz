import { useState } from "react";
import { createPortal } from "react-dom";
import { Calculator as CalculatorIcon } from "lucide-react";
import { useTranslation } from "react-i18next";
import Calculator from "./Calculator";

export default function AmountCalc({ onApply }: { onApply: (amount: number) => void }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} title={t("Калькулятор")} aria-label={t("Калькулятор")} className="calc-open"><CalculatorIcon /></button>
      {open && createPortal(<Calculator onClose={() => setOpen(false)} onApply={onApply} />, document.body)}
    </>
  );
}
