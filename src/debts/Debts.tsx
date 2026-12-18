import { useState } from "react";
import { CircleDollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts } from "../api/debts";
import type { Debt } from "../types";
import Balance from "./Balance";
import DebtList from "./DebtList";
import QuickPayment from "./QuickPayment";
import SidePanel from "./SidePanel";

export default function Debts() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const { data, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  const debts = data?.filter((debt) => debt.status !== "paid") || [];
  const list = debts.filter((debt) => filter === "all" || debt.direction === filter);

  return (
    <div className="grid gap-4">
      {data && <Balance debts={debts} />}

      <div className="grid items-start gap-4 xl:grid-cols-[1fr_18rem]">
        <div className="card">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <h1 className="title">{t("Активные долги")}</h1>
            <button onClick={() => setOpen(true)} className="button"><CircleDollarSign /> {t("Быстрый платёж")}</button>
          </div>

          <div className="my-4 flex flex-wrap gap-2">
            <button onClick={() => setFilter("all")} className={filter === "all" ? "tab active" : "tab"}>{t("Все")}</button>
            <button onClick={() => setFilter("they_owe_me")} className={filter === "they_owe_me" ? "tab active" : "tab"}>{t("Мне должны")}</button>
            <button onClick={() => setFilter("i_owe_them")} className={filter === "i_owe_them" ? "tab active" : "tab"}>{t("Я должен")}</button>
          </div>

          {isError && <p className="error">{t("Нет связи с сервером")}</p>}
          {data && <DebtList debts={list} />}
        </div>

        <SidePanel />
      </div>

      {open && <QuickPayment debts={debts} onClose={() => setOpen(false)} />}
    </div>
  );
}
