import { useTranslation } from "react-i18next";
import type { CSSProperties } from "react";

const layers = [-10, -8, -6, -4, -2, 0, 2, 4, 6, 8, 10];

function Coin() {
  return (
    <div className="coin">
      {layers.map((z) => <span key={z} style={{ "--z": z + "px" } as CSSProperties}></span>)}
      <img src="/coin.svg" alt="" />
    </div>
  );
}

export default function AuthPicture() {
  const { t } = useTranslation();

  return (
    <div className="auth-picture">
      <Coin />
      <p className="max-w-sm text-3xl font-semibold tracking-tight text-balance">{t("Кто кому должен и сколько осталось")}</p>
    </div>
  );
}
