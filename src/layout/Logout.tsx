import { LogOut } from "lucide-react";
import { useMutation } from "@tanstack/react-query";
import { useTranslation } from "react-i18next";
import { clearTokens } from "../api/axios";
import { logout } from "../api/user";
import Button from "../design/components/Button";

export default function Logout() {
  const { t } = useTranslation();

  const mutation = useMutation({
    mutationFn: logout,
    onSettled: () => {
      clearTokens();
      window.location.href = "/login";
    },
  });

  return <Button type="button" onClick={() => mutation.mutate()} color="red"><LogOut /> {t("Выйти")}</Button>;
}
