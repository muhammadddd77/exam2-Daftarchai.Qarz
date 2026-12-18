import { useTranslation } from "react-i18next";
import Coin from "../layout/Coin";

export default function AuthPicture() {
  const { t } = useTranslation();

  return (
    <div className="auth-picture">
      <Coin />
      <p className="max-w-sm text-3xl font-semibold tracking-tight text-balance">{t("Кто кому должен и сколько осталось")}</p>
    </div>
  );
}
