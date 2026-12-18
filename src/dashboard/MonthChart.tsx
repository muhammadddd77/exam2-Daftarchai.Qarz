import { useState } from "react";
import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useTranslation } from "react-i18next";
import { showNumber, sumMonth } from "../lib/format";
import type { Debt } from "../types";

export default function MonthChart({ debts }: { debts: Debt[] }) {
  const { t, i18n } = useTranslation();
  const today = new Date();
  const thisYear = today.getFullYear();
  const [year, setYear] = useState(thisYear);
  const [active, setActive] = useState(today.getMonth());

  const months = [];
  for (let i = 0; i < 12; i++) {
    const date = new Date(year, i);
    const name = date.toLocaleDateString(i18n.language, { month: "long" });
    months.push({ name, theyOwe: sumMonth(debts, date, "they_owe_me"), iOwe: sumMonth(debts, date, "i_owe_them") });
  }

  const maxUp = Math.max(...months.map((month) => month.theyOwe), 1);
  const maxDown = Math.max(...months.map((month) => month.iOwe), 1);
  const scale = 210 / (maxUp + maxDown);

  return (
    <div className="card h-full">
      <div className="flex items-center justify-between gap-3">
        <h2 className="subtitle">{t("Обзор долгов по месяцам")}</h2>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))} title={t("Год")} className="mt-0 w-auto py-1.5">
          <option>{thisYear}</option>
          <option>{thisYear - 1}</option>
          <option>{thisYear - 2}</option>
        </select>
      </div>

      <div className="mt-3 flex flex-wrap items-center gap-x-6 gap-y-1">
        <p className="w-full text-slate-500 first-letter:uppercase sm:w-24">{months[active].name}</p>
        <p title={t("Мне должны")} className="amount"><ArrowDownLeft className="text-green-600" /> {showNumber(months[active].theyOwe)}</p>
        <p title={t("Я должен")} className="amount"><ArrowUpRight className="text-red-500" /> {showNumber(months[active].iOwe)}</p>
      </div>

      <div className="mt-5 flex">
        {months.map((month, i) => (
          <button key={i} onMouseEnter={() => setActive(i)} onFocus={() => setActive(i)} onClick={() => setActive(i)} title={month.name} className={i === active ? "month active" : "month"}>
            <span style={{ height: maxUp * scale }} className="flex items-end border-b border-slate-300">
              <span style={{ height: month.theyOwe * scale }} className="bar rounded-t bg-green-600"></span>
            </span>
            <span style={{ height: maxDown * scale }} className="flex items-start">
              <span style={{ height: month.iOwe * scale }} className="bar rounded-b bg-red-500"></span>
            </span>
            <span className="mt-2 block text-[10px] md:text-sm">{month.name.slice(0, 3)}</span>
          </button>
        ))}
      </div>

      <div className="mt-4 flex gap-6 text-sm text-slate-500">
        <p className="flex items-center gap-2"><span className="h-3 w-1 rounded bg-green-600"></span> {t("Мне должны")}</p>
        <p className="flex items-center gap-2"><span className="h-3 w-1 rounded bg-red-500"></span> {t("Я должен")}</p>
      </div>
    </div>
  );
}
