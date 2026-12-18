import { useTranslation } from "react-i18next"

const Archive = () => {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-3xl font-semibold">{t("Архив")}</h1>
      <p className="mt-2 text-slate-600">{t("Здесь будут оплаченные долги")}</p>
    </div>
  )
}

export default Archive
