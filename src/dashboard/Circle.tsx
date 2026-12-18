type Props = { percent: number; color: string; background: string; text?: string };

export default function Circle({ percent, color, background, text }: Props) {
  return (
    <div className="relative mx-auto my-6 size-56">
      <svg viewBox="0 0 100 100" fill="none" strokeWidth="16" className="-rotate-90">
        <circle cx="50" cy="50" r="42" className={background} />
        {percent > 0 && <circle cx="50" cy="50" r="42" pathLength="100" strokeDasharray={percent + " 100"} strokeLinecap="round" className={color} />}
      </svg>
      <div className="absolute inset-0 grid content-center text-center">
        <p className="text-4xl font-bold">{percent}%</p>
        {text && <p className="text-sm text-slate-500">{text}</p>}
      </div>
    </div>
  );
}
