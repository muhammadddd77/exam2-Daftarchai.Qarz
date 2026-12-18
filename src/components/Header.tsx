import { useIsFetching, useQuery } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { getSummary } from "../lib/requests"
import AddDebt from "./AddDebt"
import Icon from "./Icon"
import Notifications from "./Notifications"
import ProfileMenu from "./ProfileMenu"

const Header = ({ open, setOpen }: any) => {
  const { t, i18n } = useTranslation()
  const fetching = useIsFetching()
  const { isError } = useQuery({ queryKey: ["summary"], queryFn: getSummary })

  let syncText = "Все изменения синхронизированы"
  let syncColor = "text-green-600"
  if (fetching) {
    syncText = "Синхронизация..."
    syncColor = "text-slate-400"
  } else if (isError) {
    syncText = "Нет связи с сервером"
    syncColor = "text-red-600"
  }

  function changeLanguage(e: any) {
    i18n.changeLanguage(e.target.value)
    localStorage.setItem("lang", e.target.value)
    document.documentElement.lang = e.target.value
  }

  function fullScreen() {
    if (document.fullscreenElement) {
      document.exitFullscreen()
    } else {
      document.documentElement.requestFullscreen()
    }
  }

  return (
    <header className="flex items-center gap-1 sm:gap-3 border-b border-slate-200 bg-white p-3">
      <img src="/logo.svg" alt="Debt Tracker" className="size-10" />
      <button onClick={() => setOpen(!open)} aria-label={open ? t("Закрыть меню") : t("Открыть меню")} aria-expanded={open} className="icon-button">
        <Icon name="menu" />
      </button>

      <select value={i18n.language} onChange={changeLanguage} aria-label={t("Язык")} className="ml-auto cursor-pointer rounded-lg p-2 hover:bg-slate-100">
        <option value="ru">RU</option>
        <option value="en">EN</option>
        <option value="tg">TJ</option>
      </select>
      <span role="img" aria-label={t(syncText)} title={t(syncText)} className={"hidden sm:block " + syncColor}>
        <Icon name="check" />
      </span>
      <Notifications />
      <button onClick={fullScreen} aria-label={t("Полный экран")} title={t("Полный экран")} className="icon-button hidden sm:block">
        <Icon name="full" />
      </button>
      <ProfileMenu />
      <AddDebt />
    </header>
  )
}

export default Header
