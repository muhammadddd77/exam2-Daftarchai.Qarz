import { useEffect, useState } from "react";
import { Delete } from "lucide-react";
import { useTranslation } from "react-i18next";

type Props = { onClose: () => void; onApply: (amount: number) => void };

const keys = ["7", "8", "9", "÷", "4", "5", "6", "×", "1", "2", "3", "−", ",", "0", "⌫", "+", "C", "="];

function isDigit(key: string) {
  return "0123456789".includes(key);
}

function getKeyStyle(key: string) {
  if (isDigit(key) || key === ",") return "calc-key";
  return "calc-key sign";
}

function calculate(first: number, operator: string, second: number) {
  if (operator === "+") return first + second;
  if (operator === "−") return first - second;
  if (operator === "×") return first * second;
  return first / second;
}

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
    if (operator === "÷" && second === 0) return null;
    return calculate(first, operator, second);
  }

  function pressDigit(digit: string) {
    if (isNewNumber || text === "0") setText(digit);
    else if (text.length < 15) setText(text + digit);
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
    setFirst(null);
    setOperator("");
    setIsNewNumber(false);
  }

  function pressOperator(newOperator: string) {
    if (!isNewNumber && first !== null && operator !== "") {
      const result = getResult();
      if (result === null) {
        showError(t("Деление на ноль"));
        return;
      }
      setText(numberToText(result));
      setFirst(result);
    } else {
      setFirst(textToNumber(text));
    }
    setOperator(newOperator);
    setIsNewNumber(true);
  }

  function pressEquals() {
    if (first === null || operator === "") return;
    const result = getResult();
    if (result === null) {
      showError(t("Деление на ноль"));
      return;
    }
    setText(numberToText(result));
    setFirst(null);
    setOperator("");
    setIsNewNumber(true);
  }

  function handleKey(key: string) {
    setError("");
    if (isDigit(key)) pressDigit(key);
    else if (key === ",") pressComma();
    else if (key === "⌫") pressBackspace();
    else if (key === "C") pressClear();
    else if (key === "=") pressEquals();
    else pressOperator(key);
  }

  function handleApply() {
    const result = getResult();
    if (result === null) {
      showError(t("Деление на ноль"));
      return;
    }
    if (result <= 0) {
      setError(t("Сумма должна быть больше нуля"));
      return;
    }
    onApply(Number(result.toFixed(2)));
    onClose();
  }

  useEffect(() => {
    function handleKeyDown(event: KeyboardEvent) {
      let key = event.key;
      if (key === "Escape") {
        onClose();
        return;
      }
      if (key === ".") key = ",";
      if (key === "-") key = "−";
      if (key === "*") key = "×";
      if (key === "/") key = "÷";
      if (key === "Enter") key = "=";
      if (key === "Backspace") key = "⌫";
      if (key === "Delete") key = "C";
      if (keys.includes(key)) {
        event.preventDefault();
        handleKey(key);
      }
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
            <button type="button" key={key} onClick={() => handleKey(key)} className={getKeyStyle(key)}>
              {key === "⌫" ? <Delete /> : key}
            </button>
          ))}
          <button type="button" onClick={handleApply} className="button col-span-2 h-14">{t("Применить")}</button>
        </div>
      </div>
    </div>
  );
}
