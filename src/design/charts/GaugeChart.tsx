import type { CSSProperties } from "react";
import CountUp from "../../layout/CountUp";

type Props = { percent: number; text: string; color: string; background: string };

export default function GaugeChart({ percent, text, color, background }: Props) {
  const lines = [];
  for (let i = 0; i <= 40; i++) lines.push(i);

  return (
    <div className="gauge">
      <svg viewBox="0 0 200 104" strokeLinecap="round" role="img" aria-label={percent + "% " + text}>
        <title>{percent + "% " + text}</title>
        {lines.map((i) => (
          <line key={i} x1="4" y1="100" x2="22" y2="100" transform={"rotate(" + i * 4.5 + " 100 100)"} style={{ "--i": i } as CSSProperties} className={i * 2.5 <= percent && percent > 0 ? color : background} />
        ))}
      </svg>
      <div className="gauge-text">
        <p className="text-4xl font-semibold tracking-tight"><CountUp value={percent} /><span className="text-xl text-slate-500">%</span></p>
        <p className="text-sm text-slate-500">{text}</p>
      </div>
    </div>
  );
}
