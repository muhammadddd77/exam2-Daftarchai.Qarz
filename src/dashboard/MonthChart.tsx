import { useState } from "react";
import { useTranslation } from "react-i18next";
import { showMoney, showNumber } from "../lib/format";
import type { Debt } from "../types";

export default function MonthChart({ debts }: { debts: Debt[] }) {
  const { t, i18n } = useTranslation();
  const thisYear = new Date().getFullYear();
  const [year, setYear] = useState(thisYear);

  function getSum(month: number, direction: string) {
    let sum = 0;
    for (const debt of debts) {
      const date = new Date(debt.created_at);
      if (date.getFullYear() === year && date.getMonth() === month && debt.direction === direction) {
        sum = sum + debt.amount;
      }
    }
    return sum;
  }

  let max = 10;
  const months = [];

  for (let i = 0; i < 12; i++) {
    const name = new Date(year, i).toLocaleDateString(i18n.language, { month: "short" }).slice(0, 3);
    const theyOwe = getSum(i, "they_owe_me");
    const iOwe = getSum(i, "i_owe_them");

    if (theyOwe > max) max = theyOwe;
    if (iOwe > max) max = iOwe;
    months.push({ name, theyOwe, iOwe });
  }

  const step = 10 ** (String(Math.round(max)).length - 1);
  max = Math.ceil(max / step) * step;

  return (
    <div className="card h-full">
      <div className="flex items-center justify-between gap-3">
        <h2 className="subtitle">{t("Обзор долгов по месяцам")}</h2>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))} title={t("Год")} className="w-auto">
          <option>{thisYear}</option>
          <option>{thisYear - 1}</option>
          <option>{thisYear - 2}</option>
        </select>
      </div>

      <div className="relative mt-8 flex h-72 gap-1 pl-18">
        {[100, 80, 60, 40, 20, 0].map((line) => (
          <div key={line} style={{ bottom: line + "%" }} className="absolute left-0 flex w-full translate-y-1/2 items-center gap-2">
            <p className="w-16 text-right text-xs text-slate-500">{showNumber((max * line) / 100)}</p>
            <p className="flex-1 border-t border-dashed border-slate-200"></p>
          </div>
        ))}
        {months.map((month) => (
          <div key={month.name} className="relative flex min-w-0 flex-1 items-end justify-center gap-0.5">
            <div style={{ height: (month.theyOwe / max) * 100 + "%" }} title={showMoney(month.theyOwe)} className="w-1.5 rounded-t bg-green-600 md:w-3"></div>
            <div style={{ height: (month.iOwe / max) * 100 + "%" }} title={showMoney(month.iOwe)} className="w-1.5 rounded-t bg-red-500 md:w-3"></div>
          </div>
        ))}
      </div>
      <div className="mt-4 flex gap-1 pl-18 text-center text-[9px] text-slate-500 md:text-sm">
        {months.map((month) => <p key={month.name} className="min-w-0 flex-1">{month.name}</p>)}
      </div>

      <div className="mt-4 flex justify-center gap-5 text-sm text-slate-500">
        <p className="flex items-center gap-1"><span className="size-4 bg-green-600"></span> {t("Мне должны")}</p>
        <p className="flex items-center gap-1"><span className="size-4 bg-red-500"></span> {t("Я должен")}</p>
      </div>
    </div>
  );
}