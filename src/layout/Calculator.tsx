import { useEffect, useState } from "react";
import { createPortal } from "react-dom";
import { Calculator as CalculatorIcon, Delete } from "lucide-react";
import { useTranslation } from "react-i18next";
import Button from "../design/components/Button";

type Props = { onClose: () => void; onApply: (amount: number) => void };

const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", ",", "0", "⌫", "+", "C", "="];
const keyboard: { [key: string]: string } = { ".": ",", "-": "−", "*": "×", "/": "÷", Enter: "=", Backspace: "⌫", Delete: "C" };

function textToNumber(text: string) {
  return Number(text.replace(",", "."));
}

function numberToText(number: number) {
  return String(Number(number.toFixed(8))).replace(".", ",");
}

export default function Calculator({ onClose, onApply }: Props) {
  const { t } = useTranslation();
  const [text, setText] = useState("0");
  const [first, setFirst] = useState<number | null>(null);
  const [operator, setOperator] = useState("");
  const [isNewNumber, setIsNewNumber] = useState(false);
  const [error, setError] = useState("");

  function showError(message: string) {
    setError(message);
    setText("0");
    setFirst(null);
    setOperator("");
    setIsNewNumber(true);
  }

  function getResult() {
    const second = textToNumber(text);
    if (first === null || operator === "") return second;
    if (operator === "+") return first + second;
    if (operator === "−") return first - second;
    if (operator === "×") return first * second;
    if (second === 0) return null;
    return first / second;
  }

  function resetOperation() {
    setFirst(null);
    setOperator("");
  }

  function pressDigit(key: string) {
    if (isNewNumber || text === "0") setText(key);
    else if (text.length < 15) setText(text + key);
    setIsNewNumber(false);
  }

  function pressComma() {
    if (isNewNumber) setText("0,");
    else if (!text.includes(",")) setText(text + ",");
    setIsNewNumber(false);
  }

  function pressBackspace() {
    if (isNewNumber) return;
    if (text.length > 1) setText(text.slice(0, -1));
    else setText("0");
  }

  function pressClear() {
    setText("0");
    resetOperation();
    setIsNewNumber(false);
  }

  function pressEquals() {
    const hasOperation = first !== null && operator !== "";
    if (!hasOperation) return;
    const result = getResult();
    if (result === null) return showError(t("Деление на ноль"));
    setText(numberToText(result));
    resetOperation();
    setIsNewNumber(true);
  }

  function pressOperator(key: string) {
    const hasOperation = first !== null && operator !== "";
    let number = textToNumber(text);
    if (hasOperation && !isNewNumber) {
      const result = getResult();
      if (result === null) return showError(t("Деление на ноль"));
      setText(numberToText(result));
      number = result;
    }
    setFirst(number);
    setOperator(key);
    setIsNewNumber(true);
  }

  function handleKey(key: string) {
    setError("");
    if ("0123456789".includes(key)) pressDigit(key);
    else if (key === ",") pressComma();
    else if (key === "⌫") pressBackspace();
    else if (key === "C") pressClear();
    else if (key === "=") pressEquals();
    else pressOperator(key);
  }

  function handleApply() {
    const result = getResult();
    if (result === null) return showError(t("Деление на ноль"));
    if (result <= 0) return setError(t("Сумма должна быть больше нуля"));
    onApply(Number(result.toFixed(2)));
    onClose();
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") return onClose();
      const key = keyboard[event.key] || event.key;
      if (!keys.includes(key)) return;
      event.preventDefault();
      handleKey(key);
    }

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  });

  return (
    <div onClick={onClose} className="calc-back">
      <div onClick={(e) => e.stopPropagation()} className="calculator">
        <div className="calc-screen">
          <p className="h-5 text-sm text-slate-500">{first !== null && operator ? numberToText(first) + " " + operator : ""}</p>
          <p className="calc-number">{text}</p>
        </div>
        <p className="error">{error}</p>

        <div className="calc-keys">
          {keys.map((key) => (
            <button type="button" key={key} onClick={() => handleKey(key)} className={"0123456789,".includes(key) ? "calc-key" : "calc-key sign"}>
              {key === "⌫" ? <Delete /> : key}
            </button>
          ))}
          <Button type="button" onClick={handleApply} className="col-span-2 h-14">{t("Применить")}</Button>
        </div>
      </div>
    </div>
  );
}

export function AmountCalc({ onApply }: { onApply: (amount: number) => void }) {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);

  return (
    <>
      <button type="button" onClick={() => setOpen(true)} title={t("Калькулятор")} aria-label={t("Калькулятор")} className="calc-open"><CalculatorIcon /></button>
      {open && createPortal(<Calculator onClose={() => setOpen(false)} onApply={onApply} />, document.body)}
    </>
  );
}
