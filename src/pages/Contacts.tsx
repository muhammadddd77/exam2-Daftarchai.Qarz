import { useTranslation } from "react-i18next"

const Contacts = () => {
  const { t } = useTranslation()

  return (
    <div>
      <h1 className="text-3xl font-semibold">{t("Контакты")}</h1>
      <p className="mt-2 text-slate-600">{t("Здесь будут люди, с которыми есть долги")}</p>
    </div>
  )
}

export default Contacts
