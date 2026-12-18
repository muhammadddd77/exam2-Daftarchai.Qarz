import { useEffect, useRef, useState } from "react";
import { Delete } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = { onClose: () => void; onApply: (amount: number) => void };

const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", ",", "0", "⌫", "+", "C", "="];

function count(a: number, op: string, b: number) {
  if (op === "+") return a + b;
  if (op === "−") return a - b;
  if (op === "×") return a * b;
  return a / b;
}

function toNumber(text: string) {
  return Number(text.replace(",", "."));
}

function toText(number: number) {
  return String(Number(number.toFixed(8))).replace(".", ",");
}

export default function Calculator({ onClose, onApply }: Props) {
  const { t } = useTranslation();
  const [text, setText] = useState("0");
  const [first, setFirst] = useState<number | null>(null);
  const [op, setOp] = useState("");
  const [fresh, setFresh] = useState(false);
  const [error, setError] = useState("");
  const press = useRef<(key: string) => void>(() => {});

  function showError(message: string) {
    setError(message);
    setText("0");
    setFirst(null);
    setOp("");
    setFresh(true);
  }

  function getResult() {
    const second = toNumber(text);
    if (first === null || op === "") return second;
    if (op === "÷" && second === 0) return null;
    return count(first, op, second);
  }

  function onKey(key: string) {
    setError("");

    if (key >= "0" && key <= "9") {
      if (fresh || text === "0") setText(key);
      else if (text.length < 15) setText(text + key);
      setFresh(false);
    }

    if (key === ",") {
      if (fresh) setText("0,");
      else if (!text.includes(",")) setText(text + ",");
      setFresh(false);
    }

    if (key === "⌫") {
      if (fresh) return;
      if (text.length > 1) setText(text.slice(0, -1));
      else setText("0");
    }

    if (key === "C") {
      setText("0");
      setFirst(null);
      setOp("");
      setFresh(false);
    }

    if (key === "+" || key === "−" || key === "×" || key === "÷") {
      if (!fresh && first !== null && op !== "") {
        const result = getResult();
        if (result === null) return showError(t("Деление на ноль"));
        setText(toText(result));
        setFirst(result);
      } else {
        setFirst(toNumber(text));
      }
      setOp(key);
      setFresh(true);
    }

    if (key === "=") {
      if (first === null || op === "") return;
      const result = getResult();
      if (result === null) return showError(t("Деление на ноль"));
      setText(toText(result));
      setFirst(null);
      setOp("");
      setFresh(true);
    }
  }

  useEffect(() => {
    press.current = onKey;
  });

  useEffect(() => {
    function onKeyDown(event: KeyboardEvent) {
      let key = event.key;
      if (key === "Escape") return onClose();
      if (key === ".") key = ",";
      if (key === "-") key = "−";
      if (key === "*") key = "×";
      if (key === "/") key = "÷";
      if (key === "Enter") key = "=";
      if (key === "Backspace") key = "⌫";
      if (key === "Delete") key = "C";
      if (keys.includes(key)) {
        event.preventDefault();
        press.current(key);
      }
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [onClose]);

  function apply() {
    const result = getResult();
    if (result === null) return showError(t("Деление на ноль"));
    if (result <= 0) return setError(t("Сумма должна быть больше нуля"));
    onApply(Number(result.toFixed(2)));
    onClose();
  }

  return (
    <div onClick={onClose} className="calc-back">
      <div onClick={(e) => e.stopPropagation()} className="calculator">
        <div className="calc-screen">
          <p className="h-5 text-sm text-slate-500">{first !== null && op ? toText(first) + " " + op : ""}</p>
          <p className="calc-number">{text}</p>
        </div>
        <p className="error">{error}</p>

        <div className="calc-keys">
          {keys.map((key) => {
            let style = "calc-key";
            if (key !== "," && !(key >= "0" && key <= "9")) style = "calc-key sign";
            return <button type="button" key={key} onClick={() => onKey(key)} className={style}>{key === "⌫" ? <Delete /> : key}</button>;
          })}
          <button type="button" onClick={apply} className="button col-span-2 h-14">{t("Применить")}</button>
        </div>
      </div>
    </div>
  );
}
