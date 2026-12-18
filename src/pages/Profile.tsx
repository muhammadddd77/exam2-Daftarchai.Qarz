import { useState } from "react"
import { useQuery, useQueryClient } from "@tanstack/react-query"
import { useTranslation } from "react-i18next"
import { axiosRequest } from "../lib/api"
import { getUser } from "../lib/requests"

const Profile = () => {
  const { t } = useTranslation()
  const queryClient = useQueryClient()
  const [message, setMessage] = useState("")
  const { data: user } = useQuery({ queryKey: ["user"], queryFn: getUser })

  async function handleSubmit(e: any) {
    e.preventDefault()
    const name = e.target.name.value.trim()
    if (!name) {
      setMessage("Введите имя")
      return
    }
    try {
      const { data } = await axiosRequest.patch("/users/me", { name: name })
      queryClient.setQueryData(["user"], data)
      setMessage("Сохранено")
    } catch (error) {
      console.log(error)
      setMessage("Не удалось сохранить")
    }
  }

  if (!user) {
    return <p>{t("Загрузка...")}</p>
  }

  return (
    <form onSubmit={handleSubmit} className="grid max-w-md gap-4">
      <h1 className="text-3xl font-semibold">{t("Профиль")}</h1>
      <label>
        {t("Имя")}
        <input name="name" defaultValue={user.name} maxLength={120} className="input bg-white" />
      </label>
      <p>Email: {user.email}</p>
      <button type="submit" className="button">{t("Сохранить")}</button>
      <p role="status">{t(message)}</p>
    </form>
  )
}

export default Profile
