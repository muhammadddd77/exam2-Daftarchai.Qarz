import type { LucideIcon } from "lucide-react";
import type { ReactNode } from "react";
import Card from "./Card";

type Props = { label: string; value: ReactNode; icon?: LucideIcon; tone?: "green" | "red" };

export default function StatCard({ label, value, icon: Icon, tone }: Props) {
  const toneClass = tone === "green" ? "text-green-600" : tone === "red" ? "text-red-500" : "";
  return (
    <Card className="stat-card">
      {Icon && <span className="stat-card__icon"><Icon className="size-5" /></span>}
      <p className="text-slate-500">{label}</p>
      <p className={"number " + toneClass}>{value}</p>
    </Card>
  );
}
