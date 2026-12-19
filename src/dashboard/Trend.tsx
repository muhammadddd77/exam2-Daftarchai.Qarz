import { ArrowDown, ArrowUp } from "lucide-react";
import { useTranslation } from "react-i18next";
import CountUp from "../layout/CountUp";
import LineChart from "../design/charts/LineChart";
import Card from "../design/components/Card";

function Percent({ now, before }: { now: number; before: number }) {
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

export default function Trend({ title, sums, color }: { title: string; sums: number[]; color: string }) {
  return (
    <Card>
      <div className="flex justify-between gap-3">
        <p className="text-slate-500">{title}</p>
        <Percent now={sums[11]} before={sums[10]} />
      </div>
      <p className="number"><CountUp value={sums[11]} /> <small className="text-sm font-normal text-slate-500">TJS</small></p>
      <div className={"mt-3 " + color}><LineChart sums={sums} height="h-14" /></div>
    </Card>
  );
}
