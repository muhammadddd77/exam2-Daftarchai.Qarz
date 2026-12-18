import { useTranslation } from "react-i18next";

export default function DebtRatio({ theyOwe, iOwe }: { theyOwe: number; iOwe: number }) {
  const { t } = useTranslation();
  if (theyOwe + iOwe <= 0) return null;

  const percent = Math.round((theyOwe / (theyOwe + iOwe)) * 100);

  return (
    <div className="card">
      <h2 className="subtitle">{t("Соотношение долгов")}</h2>
      <div style={{ background: "conic-gradient(#16a34a " + percent + "%, #ef4444 0)" }} className="mx-auto my-6 grid size-52 place-items-center rounded-full">
        <div className="grid size-36 content-center rounded-full bg-card text-center">
          <p className="text-3xl font-bold">{percent}%</p>
          <p className="text-sm text-slate-500">{t("Мне должны")}</p>
        </div>
      </div>
      <p className="flex justify-between text-green-600">{t("Мне должны")} <b>{percent}%</b></p>
      <p className="mt-2 flex justify-between text-red-500">{t("Я должен")} <b>{100 - percent}%</b></p>
    </div>
  );
}
