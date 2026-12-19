import { Languages } from "lucide-react";
import { useTranslation } from "react-i18next";
import LanguageButtons from "./LanguageButtons";
import Card from "../design/components/Card";

export default function LanguageCard() {
  const { t } = useTranslation();

  return (
    <Card className="grid gap-5">
      <div className="flex items-center gap-4">
        <p className="icon-box bg-cyan-500/10 text-cyan-500"><Languages /></p>
        <h2 className="font-semibold">{t("Язык")}</h2>
      </div>
      <LanguageButtons />
    </Card>
  );
}
