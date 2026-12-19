import { ArrowDownLeft, ArrowUpRight, ChartPie } from "lucide-react";
import { useTranslation } from "react-i18next";
import { showNumber } from "../lib/format";
import GaugeChart from "../design/charts/GaugeChart";
import EmptyState from "../design/components/EmptyState";
import Card from "../design/components/Card";

export default function DebtRatio({ theyOwe, iOwe }: { theyOwe: number; iOwe: number }) {
  const { t } = useTranslation();
  const all = theyOwe + iOwe;

  return (
    <Card className="flex flex-col">
      <h2 className="subtitle">{t("Соотношение долгов")}</h2>
      {all <= 0 && <EmptyState icon={ChartPie} text={t("Данные не найдены")} />}
      {all > 0 && (
        <>
          <div className="my-auto">
            <GaugeChart percent={Math.round((theyOwe / all) * 100)} text={t("Мне должны")} color="stroke-green-600" background="stroke-red-500" />
          </div>
          <div className="line"><ArrowDownLeft className="text-green-600" /> <p>{t("Мне должны")}</p> <b>{showNumber(theyOwe)}</b></div>
          <div className="line"><ArrowUpRight className="text-red-500" /> <p>{t("Я должен")}</p> <b>{showNumber(iOwe)}</b></div>
        </>
      )}
    </Card>
  );
}
