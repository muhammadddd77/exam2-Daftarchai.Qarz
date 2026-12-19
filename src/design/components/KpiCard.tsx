import { Link } from "react-router";

type Props = {
  to: string;
  label: string;
  value: string;
  unit?: string;
  note?: string;
  tone: "green" | "red" | "amber" | "blue";
};

export default function KpiCard({ to, label, value, unit, note, tone }: Props) {
  return (
    <Link to={to} className={"card kpi kpi--" + tone}>
      <p className="kpi-label"><span className="kpi-dot"></span>{label}</p>
      <p className="kpi-value">{value} {unit && <small>{unit}</small>}</p>
      <p className="kpi-note">{note}</p>
    </Link>
  );
}
