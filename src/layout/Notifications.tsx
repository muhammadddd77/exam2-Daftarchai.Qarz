import { useState } from "react";
import { Bell } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getSummary } from "../api/debts";
import { isLate, showDate, showMoney } from "../lib/format";
import type { Summary } from "../types";

export default function Notifications() {
  const { t } = useTranslation();
  const { data } = useQuery<Summary>({ queryKey: ["summary"], queryFn: getSummary });
  const [read, setRead] = useState(localStorage.getItem("read") || "");

  const debts = data?.upcoming_due || [];
  const news = debts.filter((debt) => isLate(debt.due_date) && !read.includes(debt.id));

  function readAll() {
    const ids = read + news.map((debt) => debt.id);
    localStorage.setItem("read", ids);
    setRead(ids);
  }

  return (
    <>
      <button popoverTarget="notifications" title={t("Уведомления")} className="icon-button relative">
        <Bell />
        {news.length > 0 && <span className="absolute top-0 right-0 rounded-full bg-red-600 px-1.5 text-xs text-white">{news.length}</span>}
      </button>

      <div popover="auto" id="notifications" className="dropdown">
        <h2 className="text-lg font-semibold">{t("Уведомления")}</h2>
        {news.length === 0 && <p>{t("Новых уведомлений нет")}</p>}
        {news.map((debt) => (
          <div key={debt.id} className="border-b border-slate-200 py-3">
            <p className="font-medium text-red-600">{t("Просроченный долг")}</p>
            <p>{debt.contact_name}, {showMoney(debt.amount)}</p>
            <p className="text-sm">{t("До")} {showDate(debt.due_date)}</p>
          </div>
        ))}
        {news.length > 0 && <button onClick={readAll} className="link mt-3">{t("Отметить все как прочитанные")}</button>}
      </div>
    </>
  );
}
