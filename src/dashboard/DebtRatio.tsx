import { ChartPie } from "lucide-react";
import { useTranslation } from "react-i18next";
import Empty from "../layout/Empty";
import Circle from "./Circle";

export default function DebtRatio({ theyOwe, iOwe }: { theyOwe: number; iOwe: number }) {
  const { t } = useTranslation();
  const all = theyOwe + iOwe;
  const percent = Math.round((theyOwe / all) * 100);

  return (
    <div className="card">
      <h2 className="subtitle">{t("Соотношение долгов")}</h2>
      {all <= 0 && <Empty icon={ChartPie} text={t("Данные не найдены")} />}
      {all > 0 && (
        <>
          <Circle percent={percent} color="stroke-green-600" background="stroke-red-500" text={t("Мне должны")} />
          <p className="flex items-center gap-3">
            <span className="size-3 rounded-full bg-green-600"></span>
            <span className="flex-1 text-slate-500">{t("Мне должны")}</span>
            <b>{percent}%</b>
          </p>
          <p className="mt-4 flex items-center gap-3">
            <span className="size-3 rounded-full bg-red-500"></span>
            <span className="flex-1 text-slate-500">{t("Я должен")}</span>
            <b>{100 - percent}%</b>
          </p>
        </>
      )}
    </div>
  );
}
