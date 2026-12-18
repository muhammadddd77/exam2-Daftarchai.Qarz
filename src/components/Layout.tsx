import { useState } from "react"
import { useTranslation } from "react-i18next"
import { NavLink, Outlet } from "react-router"
import Header from "./Header"

const links = [
  { path: "/", name: "Панель управления" },
  { path: "/debts", name: "Долги" },
  { path: "/archive", name: "Архив" },
  { path: "/contacts", name: "Контакты" },
  { path: "/folders", name: "Папки" },
  { path: "/profile", name: "Профиль" },
]

const Layout = () => {
  const { t } = useTranslation()
  const [open, setOpen] = useState(window.innerWidth >= 768)

  function closeOnPhone() {
    if (window.innerWidth < 768) {
      setOpen(false)
    }
  }

  return (
    <div className="min-h-screen flex flex-col bg-slate-50 text-slate-900">
      <Header open={open} setOpen={setOpen} />

      <div className="relative flex flex-1">
        {open && (
          <nav className="absolute md:static z-10 inset-0 md:w-64 shrink-0 grid gap-1 content-start p-3 bg-white border-r border-slate-200">
            {links.map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                onClick={closeOnPhone}
                className={({ isActive }) =>
                  isActive
                    ? "px-3 py-2.5 rounded-lg bg-ink font-medium text-white"
                    : "px-3 py-2.5 rounded-lg text-slate-700 hover:bg-slate-100"
                }
              >
                {t(link.name)}
              </NavLink>
            ))}
          </nav>
        )}
        <main className="flex-1 min-w-0 p-4 md:p-8">
          <Outlet />
        </main>
      </div>
    </div>
  )
}

export default Layout
