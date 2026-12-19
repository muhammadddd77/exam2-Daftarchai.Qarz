import CountUp from "../layout/CountUp";
import LineChart from "../design/charts/LineChart";
import Percent from "./Percent";

export default function Trend({ title, sums, color }: { title: string; sums: number[]; color: string }) {
  return (
    <div className="card">
      <div className="flex justify-between gap-3">
        <p className="text-slate-500">{title}</p>
        <Percent now={sums[11]} before={sums[10]} />
      </div>
      <p className="number"><CountUp value={sums[11]} /> <small className="text-sm font-normal text-slate-500">TJS</small></p>
      <div className={"mt-3 " + color}><LineChart sums={sums} height="h-14" /></div>
    </div>
  );
}
