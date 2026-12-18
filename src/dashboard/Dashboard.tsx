import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts, getSummary } from "../api/debts";
import { getUser } from "../api/user";
import Balance from "../debts/Balance";
import DebtRow from "../debts/DebtRow";
import type { Debt, Summary, User } from "../types";
import Counts from "./Counts";
import DebtRatio from "./DebtRatio";
import MonthChart from "./MonthChart";

export default function Dashboard() {
  const { t } = useTranslation();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });
  const { data: summary } = useQuery<Summary>({ queryKey: ["summary"], queryFn: getSummary });
  const { data: debts, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!debts || !summary) return <p>{t("Загрузка")}</p>;

  const soon = debts.filter((debt) => summary.upcoming_due.find((item) => item.id === debt.id));

  return (
    <div className="grid gap-4">
      <h1 className="title">{t("Добро пожаловать")}, {user?.name}!</h1>
      <Balance />
      <Counts summary={summary} />

      <div className="grid items-start gap-4 xl:grid-cols-[1fr_20rem]">
        <MonthChart debts={debts} />
        <DebtRatio theyOwe={summary.outstanding.they_owe_me} iOwe={summary.outstanding.i_owe_them} />
      </div>

      <div className="card">
        <h2 className="subtitle">{t("Ближайшие сроки")}</h2>
        {soon.length === 0 && <p className="mt-3">{t("Долгов нет")}</p>}
        {soon.map((debt) => <DebtRow key={debt.id} debt={debt} />)}
      </div>
    </div>
  );
}
