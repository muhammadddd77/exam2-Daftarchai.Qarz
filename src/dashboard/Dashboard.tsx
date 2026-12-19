import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts, getSummary } from "../api/debts";
import { getUser } from "../api/user";
import Skeleton from "../design/components/Skeleton";
import MonthlyBars from "../design/charts/MonthlyBars";
import DebtRow from "../debts/DebtRow";
import type { Debt, Summary, User } from "../types";
import Counts from "./Counts";
import DebtRatio from "./DebtRatio";
import FolderTotals from "./FolderTotals";
import HealthIndex from "./HealthIndex";
import LastPayments from "./LastPayments";
import Overview from "./Overview";
import TopContacts from "./TopContacts";
import Card from "../design/components/Card";

export default function Dashboard() {
  const { t } = useTranslation();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });
  const { data: summary } = useQuery<Summary>({ queryKey: ["summary"], queryFn: getSummary });
  const { data: debts, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!debts || !summary) {
    return (
      <div className="grid gap-4" aria-busy="true">
        <Skeleton className="h-8 w-72" />
        <Skeleton className="h-64" />
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
          <Skeleton className="h-72" />
        </div>
      </div>
    );
  }

  const active = debts.filter((debt) => debt.status !== "paid");
  const soon = debts.filter((debt) => summary.upcoming_due.find((item) => item.id === debt.id));

  return (
    <div className="grid gap-4">
      <h1 className="title">{t("Добро пожаловать")}, {user?.name}!</h1>
      <Overview debts={debts} summary={summary} />

      <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        <div className="sm:col-span-2"><MonthlyBars debts={debts} /></div>
        <DebtRatio theyOwe={summary.outstanding.they_owe_me} iOwe={summary.outstanding.i_owe_them} />
        <FolderTotals debts={active} />
        <TopContacts debts={active} />
        <HealthIndex debts={active} />
        <LastPayments />
        <Counts summary={summary} />
      </div>

      <Card>
        <h2 className="subtitle">{t("Ближайшие сроки")}</h2>
        {soon.length === 0 && <p className="mt-3">{t("Долгов нет")}</p>}
        {soon.map((debt) => <DebtRow key={debt.id} debt={debt} />)}
      </Card>
    </div>
  );
}
