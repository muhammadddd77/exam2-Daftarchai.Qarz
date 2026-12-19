import CountUp from "../layout/CountUp";

type Props = { percent: number; text: string; color: string; background: string };

export default function Gauge({ percent, text, color, background }: Props) {
  const lines = [];
  for (let i = 0; i <= 40; i++) lines.push(i);

  function getLineColor(i: number) {
    const isFilled = i * 2.5 <= percent && percent > 0;
    if (isFilled) return color;
    return background;
  }

  return (
    <div className="relative mx-auto my-5 w-full max-w-60">
      <svg viewBox="0 0 200 104" strokeLinecap="round" style={{ strokeWidth: 2.5 }}>
        {lines.map((i) => (
          <line key={i} x1="4" y1="100" x2="22" y2="100" transform={"rotate(" + i * 4.5 + " 100 100)"} className={getLineColor(i)} />
        ))}
      </svg>
      <div className="absolute inset-x-0 bottom-0 text-center">
        <p className="text-4xl font-semibold tracking-tight"><CountUp value={percent} /><span className="text-xl text-slate-500">%</span></p>
        <p className="text-sm text-slate-500">{text}</p>
      </div>
    </div>
  );
}
