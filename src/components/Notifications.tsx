import { useState } from "react"
import { useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { getSummary } from "../lib/requests"
import Icon from "./Icon"

const Notifications = () => {
  const { t } = useTranslation()
  const { data } = useQuery({ queryKey: ["summary"], queryFn: getSummary })
  const [read, setRead] = useState(JSON.parse(localStorage.getItem("read") || "[]"))

  const today = new Date()
  today.setHours(0, 0, 0, 0)

  const list = (data?.upcoming_due || []).map((debt: any) => {
    const title = new Date(debt.due_date) < today ? "Просроченный долг" : "Скоро срок"
    return { ...debt, title: title, key: debt.id + title }
  })
  const news = list.filter((item: any) => !read.includes(item.key))

  function readAll() {
    const keys = list.map((item: any) => item.key)
    localStorage.setItem("read", JSON.stringify(keys))
    setRead(keys)
  }

  return (
    <>
      <button popoverTarget="notifications" aria-label={t("Уведомления") + ": " + news.length} className="icon-button relative">
        <Icon name="bell" />
        {news.length > 0 && <span className="absolute top-0 right-0 min-w-5 rounded-full bg-red-600 px-1 text-xs leading-5 text-white">{news.length}</span>}
      </button>

      <div popover="auto" id="notifications" className="dropdown w-88">
        <h2 className="text-lg font-semibold">{t("Уведомления")}</h2>
        {news.length === 0 && <p className="mt-2 text-slate-600">{t("Новых уведомлений нет")}</p>}
        {news.map((item: any) => (
          <div key={item.key} className="mt-3 border-t border-slate-200 pt-3">
            <p className={item.title === "Скоро срок" ? "font-medium text-amber-700" : "font-medium text-red-600"}>{t(item.title)}</p>
            <p>{item.contact_name}, {item.amount} {item.currency}</p>
            <p className="text-sm text-slate-600">{new Date(item.due_date).toLocaleDateString("ru-RU")}</p>
          </div>
        ))}
        {news.length > 0 && <button onClick={readAll} className="mt-4 cursor-pointer font-medium text-ink underline">{t("Отметить все как прочитанные")}</button>}
      </div>
    </>
  )
}

export default Notifications
