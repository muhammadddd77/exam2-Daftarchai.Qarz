import { useState } from "react";
import { CircleDollarSign } from "lucide-react";
import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts } from "../api/debts";
import { showNumber, sumLeft } from "../lib/format";
import type { Debt } from "../types";
import Balance from "./Balance";
import DebtList from "./DebtList";
import QuickPayment from "./QuickPayment";
import SidePanel from "./SidePanel";
import Card from "../design/components/Card";
import Button from "../design/components/Button";

export default function Debts() {
  const { t } = useTranslation();
  const [open, setOpen] = useState(false);
  const [filter, setFilter] = useState("all");
  const { data, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  const debts = data?.filter((debt) => debt.status !== "paid") || [];
  const list = debts.filter((debt) => filter === "all" || debt.direction === filter);

  const theyOwe = sumLeft(debts, "they_owe_me");
  const iOwe = sumLeft(debts, "i_owe_them");

  return (
    <div className="grid gap-4">
      {data && <Balance debts={debts} />}

      <div className="debts-layout">
        <Card>
          <div className="page-header">
            <h1 className="title">{t("Активные долги")}</h1>
            <Button onClick={() => setOpen(true)}><CircleDollarSign /> {t("Быстрый платёж")}</Button>
          </div>

          <div className="debt-tabs">
            <button onClick={() => setFilter("all")} className={filter === "all" ? "tab active" : "tab"}>{t("Все")} <b className="tab-sum">{debts.length}</b></button>
            <button onClick={() => setFilter("they_owe_me")} className={filter === "they_owe_me" ? "tab active" : "tab"}>{t("Мне должны")} <b className="tab-sum">{showNumber(theyOwe)}</b></button>
            <button onClick={() => setFilter("i_owe_them")} className={filter === "i_owe_them" ? "tab active" : "tab"}>{t("Я должен")} <b className="tab-sum">{showNumber(iOwe)}</b></button>
          </div>

          {isError && <p className="error">{t("Нет связи с сервером")}</p>}
          {data && <DebtList debts={list} />}
        </Card>

        <SidePanel />
      </div>

      {open && <QuickPayment debts={debts} onClose={() => setOpen(false)} />}
    </div>
  );
}
