import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageButtons from "./LanguageButtons";

export default function LanguageCard() {
  const { t } = useTranslation();

  return (
    <div className="card flex flex-wrap items-center gap-4">
      <p className="icon-box bg-cyan-500/10 text-cyan-500"><Languages /></p>
      <h2 className="mr-auto font-semibold">{t("Язык")}</h2>
      <LanguageButtons />
    </div>
  );
}
