import { useState } from "react"
import { useForm } from "react-hook-form"
import { zodResolver } from "@hookform/resolvers/zod"
import { useTranslation } from "react-i18next"
import { Link, Navigate, useNavigate } from "react-router"
import { axiosRequest } from "../lib/api"
import { saveTokens } from "../lib/tokens"
import { loginSchema } from "../schemas/auth"

const Login = () => {
  const { t } = useTranslation()
  const navigate = useNavigate()
  const token = localStorage.getItem("access_token")
  const [serverError, setServerError] = useState("")
  const { register, handleSubmit, formState: { errors, isSubmitting } } = useForm({
    resolver: zodResolver(loginSchema),
    defaultValues: { email: "", password: "" },
  })

  async function LoginFn(obj: any) {
    try {
      const { data } = await axiosRequest.post("/auth/login", obj)
      saveTokens(data.accessToken, data.refreshToken)
      navigate("/")
    } catch (error: any) {
      if (error.response?.status === 401) {
        setServerError("Неверный email или пароль")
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
      <form onSubmit={handleSubmit(LoginFn)} noValidate className="w-full max-w-md bg-white rounded-2xl shadow-lg overflow-hidden">
        <div className="p-6 sm:px-8 bg-ink text-white">
          <p className="font-medium">Debt Tracker</p>
          <h1 className="mt-4 text-3xl font-semibold">{t("Вход")}</h1>
          <p className="mt-1">{t("Войдите, чтобы увидеть свои долги")}</p>
        </div>

        <div className="grid gap-4 p-6 sm:p-8">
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

          {serverError && <p role="alert" className="text-sm text-red-600">{t(serverError)}</p>}

          <button disabled={isSubmitting} type="submit" className="button">{t("Войти")}</button>
          <p>{t("Нет аккаунта?")} <Link to="/register" className="font-medium text-ink underline">{t("Зарегистрироваться")}</Link></p>
        </div>
      </form>
    </div>
  )
}

export default Login
