import { ArrowDown, ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import CountUp from "../layout/CountUp";

export default function Percent({ now, before }: { now: number; before: number }) {
  const { t } = useTranslation();

  let percent = 0;
  if (before > 0) percent = Math.round(((now - before) / before) * 100);
  if (before === 0 && now > 0) percent = 100;

  return (
    <p title={t("К прошлому месяцу")} className={percent >= 0 ? "trend text-green-600" : "trend text-red-500"}>
      {percent >= 0 ? <ArrowUp className="arrow-up" /> : <ArrowDown className="arrow-down" />}
      <span><CountUp value={Math.abs(percent)} />%</span>
    </p>
  );
}
