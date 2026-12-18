import { useTranslation } from "react-i18next"

const Folders = () => {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-3xl font-semibold">{t("Папки")}</h1>
      <p className="mt-2 text-slate-600">{t("Здесь будут папки для контактов")}</p>
    </div>
  )
}

export default Folders
