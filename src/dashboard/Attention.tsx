import { CircleCheck } from "lucide-react";
import { useTranslation } from "react-i18next";
import { Link } from "react-router";
import Card from "../design/components/Card";
import EmptyState from "../design/components/EmptyState";
import DebtRow from "../debts/DebtRow";
import type { Debt } from "../types";

export default function Attention({ debts, lateCount }: { debts: Debt[]; lateCount: number }) {
  const { t } = useTranslation();

  let link = "/debts";
  if (lateCount > 0) link = "/debts?filter=late";

  return (
    <Card title={t("Требует внимания")} action={<Link to={link} className="link text-sm">{t("Все долги")}</Link>}>
      {debts.length === 0 && <EmptyState icon={CircleCheck} text={t("Всё в порядке")} />}
      {debts.map((debt) => <DebtRow key={debt.id} debt={debt} />)}
    </Card>
  );
}
