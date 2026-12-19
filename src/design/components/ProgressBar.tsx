import type { CSSProperties } from "react";

type Props = { percent: number; color?: "green" | "red" | "orange" };

export default function ProgressBar({ percent, color = "orange" }: Props) {
  return (
    <div className="progress" role="progressbar" aria-valuenow={Math.round(percent)} aria-valuemin={0} aria-valuemax={100}>
      <div className={"progress-fill progress-fill--" + color} style={{ "--percent": percent + "%" } as CSSProperties}></div>
    </div>
  );
}
