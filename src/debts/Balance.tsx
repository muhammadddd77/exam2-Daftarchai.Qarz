import { ArrowDownLeft, ArrowUpRight } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getSummary } from "../api/debts";
import { showNumber } from "../lib/format";
import type { Summary } from "../types";

export default function Balance() {
  const { t } = useTranslation();
  const { data } = useQuery<Summary>({ queryKey: ["summary"], queryFn: getSummary });
  if (!data) return null;

  return (
    <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-[1.4fr_1fr_1fr]">
      <div className="relative flex min-h-44 flex-col justify-between overflow-hidden rounded-2xl bg-linear-to-br from-ink to-blue-900 p-6 text-white sm:col-span-2 xl:col-span-1">
        <div className="absolute -top-16 -right-10 size-56 rounded-full bg-accent/25"></div>
        <p className="relative">{t("Баланс")}</p>
        <p className="relative text-4xl font-bold">{showNumber(data.outstanding.net_balance)} <small className="text-xl text-white/70">TJS</small></p>
      </div>

      <div className="card">
        <p className="grid size-12 place-items-center rounded-xl bg-green-100 text-green-600"><ArrowDownLeft /></p>
        <p className="mt-3 text-slate-500">{t("Мне должны")}</p>
        <p className="text-3xl font-bold text-green-600">{showNumber(data.outstanding.they_owe_me)} <small className="text-lg text-slate-500">TJS</small></p>
      </div>

      <div className="card">
        <p className="grid size-12 place-items-center rounded-xl bg-red-100 text-red-500"><ArrowUpRight /></p>
        <p className="mt-3 text-slate-500">{t("Я должен")}</p>
        <p className="text-3xl font-bold text-red-500">{showNumber(data.outstanding.i_owe_them)} <small className="text-lg text-slate-500">TJS</small></p>
      </div>
    </div>
  );
}
