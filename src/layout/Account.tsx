import { useQuery } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { useNavigate } from "react-router";
import { getUser } from "../api/user";
import type { User } from "../types";
import Logout from "./Logout";

export default function Account() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const { data: user } = useQuery<User>({ queryKey: ["user"], queryFn: getUser });

  return (
    <>
      <button popoverTarget="profile" title={t("Профиль")} className="avatar">{user?.name[0]}</button>

      <div popover="auto" id="profile" className="dropdown">
        <p className="truncate font-semibold">{user?.name}</p>
        <p className="truncate text-sm">{user?.email}</p>
        <button popoverTarget="profile" onClick={() => navigate("/profile")} className="my-4 block">{t("Мой профиль")}</button>
        <Logout />
      </div>
    </>
  );
}
