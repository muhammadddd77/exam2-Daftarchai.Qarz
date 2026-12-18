import { useTranslation } from "react-i18next"

const Dashboard = () => {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-3xl font-semibold">{t("Панель управления")}</h1>
      <p className="mt-2 text-slate-600">{t("Здесь будет общая сводка по долгам")}</p>
    </div>
  )
}

export default Dashboard
