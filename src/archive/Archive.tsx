import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { getDebts } from "../api/debts";
import DebtList from "../debts/DebtList";
import type { Debt } from "../types";
import Card from "../design/components/Card";
import Skeleton from "../design/components/Skeleton";

export default function Archive() {
  const { t } = useTranslation();
  const { data: debts, isError } = useQuery<Debt[]>({ queryKey: ["debts"], queryFn: getDebts });

  if (isError) return <p className="error">{t("Нет связи с сервером")}</p>;
  if (!debts) return <Skeleton className="h-64" />;

  return (
    <div className="grid gap-4">
      <h1 className="title">{t("Архив")}</h1>
      <Card>
        <DebtList archive debts={debts.filter((debt) => debt.status === "paid")} />
      </Card>
    </div>
  );
}
