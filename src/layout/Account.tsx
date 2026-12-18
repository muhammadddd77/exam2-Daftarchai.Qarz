import { useMutation, useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { clearTokens } from "../api/axios";
import { getUser, logout } from "../api/user";
import type { User } from "../types";

export default function Account() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });

  const mutation = useMutation({
    mutationFn: logout,
    onSettled: () => {
      clearTokens();
      window.location.href = "/login";
    },
  });

  return (
    <>
      <button popoverTarget="profile" title={t("Профиль")} className="avatar">{user?.name[0]}</button>

      <div popover="auto" id="profile" className="dropdown">
        <p className="truncate font-semibold">{user?.name}</p>
        <p className="truncate text-sm">{user?.email}</p>
        <button popoverTarget="profile" onClick={() => navigate("/profile")} className="mt-4 block">{t("Мой профиль")}</button>
        <button onClick={() => mutation.mutate()} className="mt-4 text-red-600">{t("Выйти")}</button>
      </div>
    </>
  );
}
