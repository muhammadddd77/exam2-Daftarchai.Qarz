import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { useNavigate } from "react-router"
import { axiosRequest } from "../lib/api"
import { getUser } from "../lib/requests"
import { clearTokens } from "../lib/tokens"

const ProfileMenu = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const queryClient = useQueryClient()
  const { data: user } = useQuery({ queryKey: ["user"], queryFn: getUser })

  async function LogoutFn() {
    try {
      const refreshToken = localStorage.getItem("refresh_token")
      await axiosRequest.post("/auth/logout", { refreshToken: refreshToken })
    } catch (error) {
      console.log(error)
    }
    clearTokens()
    queryClient.clear()
    navigate("/login")
  }

  return (
    <>
      <button popoverTarget="profile" aria-label={t("Профиль")} className="size-10 shrink-0 cursor-pointer rounded-full bg-slate-900 font-semibold text-white uppercase">
        {user?.name[0]}
      </button>

      <div popover="auto" id="profile" className="dropdown w-72">
        <p className="truncate font-semibold">{user?.name}</p>
        <p className="truncate text-sm text-slate-600">{user?.email}</p>
        <div className="mt-3 grid border-t border-slate-200 pt-3">
          <button popoverTarget="profile" onClick={() => navigate("/profile")} className="cursor-pointer rounded-lg p-2.5 text-left hover:bg-slate-100">{t("Мой профиль")}</button>
          <button popoverTarget="profile" onClick={LogoutFn} className="cursor-pointer rounded-lg p-2.5 text-left text-red-600 hover:bg-red-50">{t("Выйти")}</button>
        </div>
      </div>
    </>
  )
}

export default ProfileMenu
