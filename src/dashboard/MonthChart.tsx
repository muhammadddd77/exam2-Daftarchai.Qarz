import { useState } from "react";
import { useTranslation } from "react-i18next";
import { showMoney } from "../lib/format";
import type { Debt } from "../types";

export default function MonthChart({ debts }: { debts: Debt[] }) {
  const { t, i18n } = useTranslation();
  const thisYear = new Date().getFullYear();
  const [year, setYear] = useState(thisYear);

  const months = [0, 1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11].map((month) => {
    let theyOwe = 0;
    let iOwe = 0;
    debts.forEach((debt) => {
      const date = new Date(debt.created_at);
      if (date.getFullYear() !== year || date.getMonth() !== month) return;
      if (debt.direction === "they_owe_me") theyOwe = theyOwe + debt.amount;
      else iOwe = iOwe + debt.amount;
    });
    const name = new Date(year, month).toLocaleDateString(i18n.language, { month: "short" }).slice(0, 3);
    return { name, theyOwe, iOwe };
  });

  const max = Math.max(4, ...months.map((month) => Math.max(month.theyOwe, month.iOwe)));

  return (
    <div className="card min-w-0">
      <div className="flex items-center justify-between gap-3">
        <h2 className="subtitle">{t("Обзор долгов по месяцам")}</h2>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))} title={t("Год")} className="w-auto">
          <option>{thisYear}</option>
          <option>{thisYear - 1}</option>
          <option>{thisYear - 2}</option>
        </select>
      </div>

      <div className="relative mt-8 flex h-64 gap-1 border-b border-slate-200 pl-12">
        {[100, 75, 50, 25].map((line) => (
          <p key={line} style={{ bottom: line + "%" }} className="absolute left-0 w-full translate-y-full border-t border-dashed border-slate-200 text-xs text-slate-500">
            {Math.round((max * line) / 100)}
          </p>
        ))}
        {months.map((month) => (
          <div key={month.name} className="relative flex flex-1 items-end justify-center gap-0.5">
            <div style={{ height: (month.theyOwe / max) * 100 + "%" }} title={showMoney(month.theyOwe)} className="w-1.5 rounded-t bg-green-600 md:w-3"></div>
            <div style={{ height: (month.iOwe / max) * 100 + "%" }} title={showMoney(month.iOwe)} className="w-1.5 rounded-t bg-red-500 md:w-3"></div>
          </div>
        ))}
      </div>
      <div className="mt-2 flex gap-1 pl-12 text-center text-[9px] text-slate-500 md:text-sm">
        {months.map((month) => <p key={month.name} className="min-w-0 flex-1">{month.name}</p>)}
      </div>
    </div>
  );
}
