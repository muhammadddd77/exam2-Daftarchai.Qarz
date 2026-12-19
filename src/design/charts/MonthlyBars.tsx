import { useState } from "react";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { showNumber, sumMonth } from "../../lib/format";
import type { Debt } from "../../types";

export default function MonthlyBars({ debts }: { debts: Debt[] }) {
  const { t, i18n } = useTranslation();
  const thisYear = new Date().getFullYear();
  const [year, setYear] = useState(thisYear);

  const months = [];
  let max = 1;
  for (let i = 0; i < 12; i++) {
    const date = new Date(year, i);
    const name = date.toLocaleDateString(i18n.language, { month: "long" });
    const theyOwe = sumMonth(debts, date, "they_owe_me");
    const iOwe = sumMonth(debts, date, "i_owe_them");
    if (theyOwe > max) max = theyOwe;
    if (iOwe > max) max = iOwe;
    months.push({ name, theyOwe, iOwe });
  }

  return (
    <div className="card h-full">
      <div className="card-header">
        <h2 className="subtitle">{t("Обзор долгов по месяцам")}</h2>
        <select value={year} onChange={(e) => setYear(Number(e.target.value))} title={t("Год")} className="mt-0 w-auto py-1.5">
          <option>{thisYear}</option>
          <option>{thisYear - 1}</option>
          <option>{thisYear - 2}</option>
        </select>
      </div>

      <div className="mt-4">
        {months.map((month) => (
          <div key={month.name} title={month.name + ": " + showNumber(month.theyOwe) + " / " + showNumber(month.iOwe)} className="month-row">
            <p className="truncate text-slate-500 first-letter:uppercase">{month.name}</p>
            <div className="grid gap-1.5">
              <div className="month-bar"><div className="month-bar-green" style={{ "--percent": (month.theyOwe / max) * 100 + "%" } as CSSProperties}></div></div>
              <div className="month-bar"><div className="month-bar-red" style={{ "--percent": (month.iOwe / max) * 100 + "%" } as CSSProperties}></div></div>
            </div>
            <div className="text-right text-sm">
              <p className="font-medium text-green-600">{showNumber(month.theyOwe)}</p>
              <p className="font-medium text-red-500">{showNumber(month.iOwe)}</p>
            </div>
          </div>
        ))}
      </div>

      <div className="month-legend">
        <p className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-green-600"></span> {t("Мне должны")}</p>
        <p className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-red-500"></span> {t("Я должен")}</p>
      </div>
    </div>
  );
}
