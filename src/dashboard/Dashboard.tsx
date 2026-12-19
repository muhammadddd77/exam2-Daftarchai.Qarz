import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts, getSummary } from "../api/debts";
import { getUser } from "../api/user";
import MonthlyBars from "../design/charts/MonthlyBars";
import KpiCard from "../design/components/KpiCard";
import Skeleton from "../design/components/Skeleton";
import { isLate, showNumber } from "../lib/format";
import type { Debt, Summary, User } from "../types";
import Attention from "./Attention";
import Counts from "./Counts";
import DebtRatio from "./DebtRatio";
import FolderTotals from "./FolderTotals";
import HealthIndex from "./HealthIndex";
import LastPayments from "./LastPayments";
import Overview from "./Overview";
import TopContacts from "./TopContacts";

export default function Dashboard() {
  const { t, i18n } = useTranslation();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });
  const { data: summary } = useQuery<Summary>({ queryKey: ["summary"], queryFn: getSummary });
  const { data: debts, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!debts || !summary) {
    return (
      <div className="grid gap-4" aria-busy="true">
        <Skeleton className="h-8 w-72" />
        <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
          <Skeleton className="h-28" />
        </div>
        <Skeleton className="h-48" />
        <div className="grid gap-4 lg:grid-cols-3">
          <div className="lg:col-span-2"><Skeleton className="h-80" /></div>
          <Skeleton className="h-80" />
        </div>
      </div>
    );
  }

  const active = debts.filter((debt) => debt.status !== "paid");
  const late = active.filter((debt) => isLate(debt.due_date));
  late.sort((a, b) => (a.due_date || "").localeCompare(b.due_date || ""));

  let lateSum = 0;
  for (const debt of late) lateSum = lateSum + debt.left;

  const future = active.filter((debt) => debt.due_date && !isLate(debt.due_date));
  future.sort((a, b) => (a.due_date || "").localeCompare(b.due_date || ""));
  const next = future[0];

  const attention: Debt[] = [];
  for (const debt of late) attention.push(debt);
  for (const debt of future) attention.push(debt);
  attention.splice(5);

  let nextValue = "—";
  let nextNote = t("Долгов нет");
  if (next) {
    nextValue = new Date(next.due_date || "").toLocaleDateString(i18n.language, { day: "numeric", month: "short" });
    nextNote = next.contact_name + " · " + showNumber(next.left) + " TJS";
  }

  return (
    <div className="grid gap-4">
      <h1 className="title">{t("Добро пожаловать")}, {user?.name}!</h1>

      <div className="grid grid-cols-2 gap-3 sm:gap-4 xl:grid-cols-4">
        <KpiCard to="/debts?filter=they_owe_me" tone="green" label={t("Мне должны")} value={showNumber(summary.outstanding.they_owe_me)} unit="TJS" />
        <KpiCard to="/debts?filter=i_owe_them" tone="red" label={t("Я должен")} value={showNumber(summary.outstanding.i_owe_them)} unit="TJS" />
        <KpiCard to="/debts?filter=late" tone="amber" label={t("Просрочено")} value={showNumber(lateSum)} unit="TJS" note={t("Долги") + ": " + late.length} />
        <KpiCard to="/debts" tone="blue" label={t("Ближайший срок")} value={nextValue} note={nextNote} />
      </div>

      <Attention debts={attention} lateCount={late.length} />

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><MonthlyBars debts={debts} /></div>
        <DebtRatio theyOwe={summary.outstanding.they_owe_me} iOwe={summary.outstanding.i_owe_them} />
      </div>

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <FolderTotals debts={active} />
        <TopContacts debts={active} />
        <HealthIndex debts={active} />
      </div>

      <div className="grid gap-4 lg:grid-cols-3">
        <div className="lg:col-span-2"><LastPayments /></div>
        <Counts summary={summary} />
      </div>

      <Overview debts={debts} summary={summary} />
    </div>
  );
}
