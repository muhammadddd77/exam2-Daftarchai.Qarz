import { useState } from "react";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useNavigate } from "react-router";
import { registerUser } from "../api/user";
import AuthPicture from "./AuthPicture";
import { registerSchema } from "./schema";
import Button from "../design/components/Button";

export default function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(registerSchema) });

  const mutation = useMutation({
    mutationFn: registerUser,
    onSuccess: () => navigate("/"),
    onError: (error: AxiosError) => {
      if (error.response) setError("Этот email уже зарегистрирован");
      else setError("Сервер не отвечает");
    },
  });

  if (localStorage.getItem("access_token")) return <Navigate to="/" />;

  return (
    <div className="auth-page">
      <AuthPicture />
      <form onSubmit={handleSubmit((user) => mutation.mutate(user))} noValidate className="auth-form">
        <img src="/logo.svg" alt="Debt Tracker" className="mb-4 size-11" />
        <div className="flex items-center justify-between gap-3">
          <h1 className="title">{t("Регистрация")}</h1>
          <Link to="/login" className="link">{t("Войти")}</Link>
        </div>

        <label>
          {t("Имя")}
          <input {...register("name")} maxLength={120} />
        </label>
        <p className="error">{t(errors.name?.message || "")}</p>

        <label>
          Email
          <input {...register("email")} type="email" />
        </label>
        <p className="error">{t(errors.email?.message || "")}</p>

        <label>
          {t("Пароль")}
          <input {...register("password")} type="password" />
        </label>
        <p className="error">{t(errors.password?.message || "")}</p>

        <label>
          {t("Повторите пароль")}
          <input {...register("confirmPassword")} type="password" />
        </label>
        <p className="error">{t(errors.confirmPassword?.message || "")}</p>

        <p className="error">{t(error)}</p>
        <Button disabled={mutation.isPending}>{t("Создать аккаунт")}</Button>
      </form>
    </div>
  );
}
