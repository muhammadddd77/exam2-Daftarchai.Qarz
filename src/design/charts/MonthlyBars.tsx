import { useState } from "react";
import type { CSSProperties } from "react";
import { useTranslation } from "react-i18next";
import { showMoney, showNumber, sumMonth } from "../../lib/format";
import type { Debt } from "../../types";
import Card from "../components/Card";

type Month = { short: string; full: string; theyOwe: number; iOwe: number };

function makeMonths(debts: Debt[], year: number, language: string) {
  const months: Month[] = [];
  for (let i = 0; i < 12; i++) {
    const date = new Date(year, i);
    const short = date.toLocaleDateString(language, { month: "short" }).replace(".", "").slice(0, 3);
    const full = date.toLocaleDateString(language, { month: "long", year: "numeric" });
    const theyOwe = sumMonth(debts, date, "they_owe_me");
    const iOwe = sumMonth(debts, date, "i_owe_them");
    months.push({ short, full, theyOwe, iOwe });
  }
  return months;
}

export default function MonthlyBars({ debts }: { debts: Debt[] }) {
  const { t, i18n } = useTranslation();
  const now = new Date();
  const thisYear = now.getFullYear();
  const [year, setYear] = useState(thisYear);
  const [picked, setPicked] = useState(-1);

  const months = makeMonths(debts, year, i18n.language);
  let max = 1;
  let yearTheyOwe = 0;
  let yearIOwe = 0;
  for (const month of months) {
    if (month.theyOwe > max) max = month.theyOwe;
    if (month.iOwe > max) max = month.iOwe;
    yearTheyOwe = yearTheyOwe + month.theyOwe;
    yearIOwe = yearIOwe + month.iOwe;
  }

  let current = -1;
  if (year === thisYear) current = now.getMonth();

  let shownIndex = picked;
  if (shownIndex < 0 && current >= 0) shownIndex = current;
  if (shownIndex < 0) shownIndex = 11;
  const shown = months[shownIndex];

  function getClass(index: number) {
    let name = "bars-col";
    if (index === current) name = name + " bars-col--now";
    if (index === shownIndex) name = name + " bars-col--picked";
    if (months[index].theyOwe === 0 && months[index].iOwe === 0) name = name + " bars-col--empty";
    return name;
  }

  return (
    <Card title={t("Обзор долгов по месяцам")} action={
      <select value={year} onChange={(e) => { setYear(Number(e.target.value)); setPicked(-1); }} title={t("Год")} aria-label={t("Год")} className="mt-0 w-auto py-1.5">
        <option>{thisYear}</option>
        <option>{thisYear - 1}</option>
        <option>{thisYear - 2}</option>
      </select>
    }>
      <div className="mt-3 flex flex-wrap gap-x-5 gap-y-1 text-sm text-slate-500">
        <p className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-green-600"></span> {t("Мне должны")}</p>
        <p className="flex items-center gap-2"><span className="size-2.5 rounded-full bg-red-500"></span> {t("Я должен")}</p>
      </div>

      <div className="bars-tip" aria-live="polite">
        <b className="first-letter:uppercase">{shown.full}</b>
        <span className="text-green-600">{t("Мне должны")}: {showMoney(shown.theyOwe)}</span>
        <span className="text-red-500">{t("Я должен")}: {showMoney(shown.iOwe)}</span>
        <span>{t("Разница")}: {showMoney(shown.theyOwe - shown.iOwe)}</span>
      </div>

      <div className="bars-scroll">
        <div className="bars">
          {months.map((month, index) => (
            <button
              key={index}
              onClick={() => setPicked(index)}
              onMouseEnter={() => setPicked(index)}
              onFocus={() => setPicked(index)}
              aria-label={month.full + ", " + t("Мне должны") + " " + showNumber(month.theyOwe) + ", " + t("Я должен") + " " + showNumber(month.iOwe)}
              className={getClass(index)}
            >
              <span className="bars-pair">
                <span className="bar bar--green" style={{ "--height": (month.theyOwe / max) * 100 + "%" } as CSSProperties}></span>
                <span className="bar bar--red" style={{ "--height": (month.iOwe / max) * 100 + "%" } as CSSProperties}></span>
              </span>
              <span className="bars-label">{month.short}</span>
            </button>
          ))}
        </div>
      </div>

      <div className="bars-total">
        <p>{t("Итого за год")}</p>
        <p className="text-green-600">{t("Мне должны")}: <b>{showMoney(yearTheyOwe)}</b></p>
        <p className="text-red-500">{t("Я должен")}: <b>{showMoney(yearIOwe)}</b></p>
      </div>

      <table className="sr-only">
        <caption>{t("Обзор долгов по месяцам")} {year}</caption>
        <thead>
          <tr><th>{t("Месяц")}</th><th>{t("Мне должны")}</th><th>{t("Я должен")}</th></tr>
        </thead>
        <tbody>
          {months.map((month) => (
            <tr key={month.full}><td>{month.full}</td><td>{showNumber(month.theyOwe)}</td><td>{showNumber(month.iOwe)}</td></tr>
          ))}
        </tbody>
      </table>
    </Card>
  );
}
