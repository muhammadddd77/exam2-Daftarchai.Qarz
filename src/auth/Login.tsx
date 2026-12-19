import { useState } from "react";
import type { AxiosError } from "axios";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { Link, Navigate, useNavigate } from "react-router";
import { login } from "../api/user";
import AuthPicture from "./AuthPicture";
import { loginSchema } from "./schema";
import Button from "../design/components/Button";

export default function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [error, setError] = useState("");
  const { register, handleSubmit, formState: { errors } } = useForm({ resolver: zodResolver(loginSchema) });

  const mutation = useMutation({
    mutationFn: login,
    onSuccess: () => navigate("/"),
    onError: (error: AxiosError) => {
      if (error.response) setError("Неверный email или пароль");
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
          <h1 className="title">{t("Вход")}</h1>
          <Link to="/register" className="link">{t("Создать аккаунт")}</Link>
        </div>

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

        <p className="error">{t(error)}</p>
        <Button disabled={mutation.isPending}>{t("Войти")}</Button>
      </form>
    </div>
  );
}
