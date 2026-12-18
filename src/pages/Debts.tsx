import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { getContacts, getDebts } from "../lib/requests"

const Debts = () => {
  const { t } = useTranslation()
  const { data: debts, isError } = useQuery({ queryKey: ["debts"], queryFn: getDebts })
  const { data: contacts } = useQuery({ queryKey: ["contacts"], queryFn: getContacts })

  return (
    <div>
      <h1 className="text-3xl font-semibold">{t("Долги")}</h1>
      {isError && <p className="mt-2 text-red-600">{t("Нет связи с сервером")}</p>}
      {debts?.length === 0 && <p className="mt-2 text-slate-600">{t("Долгов пока нет")}</p>}

      <div className="mt-6 grid gap-2">
        {debts?.map((debt: any) => (
          <div key={debt.id} className="flex justify-between gap-4 rounded-lg border border-slate-200 bg-white p-4">
            <div className="min-w-0">
              <p className="truncate font-medium">{contacts?.find((item: any) => item.id === debt.contact_id)?.name}</p>
              <p className="truncate text-sm text-slate-600">{debt.description}</p>
            </div>
            <div className="text-right">
              <p className={debt.direction === "they_owe_me" ? "font-semibold text-green-700" : "font-semibold text-red-600"}>{debt.amount} {debt.currency}</p>
              <p className="text-sm text-slate-600">{debt.direction === "they_owe_me" ? t("Мне должны") : t("Я должен")}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

export default Debts
