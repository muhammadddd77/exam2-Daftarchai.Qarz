import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslation } from "react-i18next"
import { Link, Navigate, useNavigate } from "react-router"
import { axiosRequest } from "../lib/api"
import { saveTokens } from "../lib/tokens"
import { registerSchema } from "../schemas/auth"

const Register = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const token = localStorage.getItem("access_token")
  const [serverError, setServerError] = useState("")
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(registerSchema),
    defaultValues: { name: "", email: "", password: "", confirmPassword: "" },
  })

  async function RegisterFn(obj: any) {
    const user = {
      name: obj.name,
      email: obj.email,
      password: obj.password,
    }

    try {
      const { data } = await axiosRequest.post("/auth/register", user)
      saveTokens(data.accessToken, data.refreshToken)
      navigate("/")
    } catch (error: any) {
      if (error.response?.status === 409) {
        setServerError("Этот email уже зарегистрирован")
      } else if (error.response?.status === 422) {
        setServerError("Проверьте данные в форме")
      } else {
        setServerError("Сервер не отвечает")
      }
    }
  }

  if (token) {
    return <Navigate to="/" />
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-slate-100 p-4 text-slate-900">
      <form onSubmit={handleSubmit(RegisterFn)} noValidate className="w-full max-w-md bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 sm:px-8 bg-ink text-white">
          <p className="font-medium">Debt Tracker</p>
          <h1 className="mt-4 text-3xl font-semibold">{t("Регистрация")}</h1>
          <p className="mt-1">{t("Создайте аккаунт, чтобы вести долги")}</p>
        </div>

        <div className="grid gap-4 p-6 sm:p-8">
          <label>
            {t("Имя")}
            <input {...register("name")} className="input" type="text" />
          </label>
          {errors.name && <p className="text-sm text-red-600">{t(errors.name.message!)}</p>}

          <label>
            Email
            <input {...register("email")} className="input" type="email" />
          </label>
          {errors.email && <p className="text-sm text-red-600">{t(errors.email.message!)}</p>}

          <label>
            {t("Пароль")}
            <input {...register("password")} className="input" type="password" />
          </label>
          {errors.password && <p className="text-sm text-red-600">{t(errors.password.message!)}</p>}

          <label>
            {t("Повторите пароль")}
            <input {...register("confirmPassword")} className="input" type="password" />
          </label>
          {errors.confirmPassword && <p className="text-sm text-red-600">{t(errors.confirmPassword.message!)}</p>}

          {serverError && <p role="alert" className="text-sm text-red-600">{t(serverError)}</p>}

          <button disabled={isSubmitting} type="submit" className="button">{t("Создать аккаунт")}</button>
          <p>{t("Уже есть аккаунт?")} <Link to="/login" className="font-medium text-ink underline">{t("Войти")}</Link></p>
        </div>
      </form>
    </div>
  )
}

export default Register
