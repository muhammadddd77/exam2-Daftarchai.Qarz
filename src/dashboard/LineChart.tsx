export default function LineChart({ sums, height }: { sums: number[]; height: string }) {
  const max = Math.max(...sums, 1);
  const min = Math.min(...sums, 0);
  const points = sums.map((sum, i) => i * 20 + "," + (95 - ((sum - min) / (max - min)) * 90)).join(" ");

  return (
    <svg viewBox="0 0 220 100" preserveAspectRatio="none" className={"w-full " + height}>
      <polygon points={"0,100 " + points + " 220,100"} fill="currentColor" opacity="0.1" />
      <polyline points={points} fill="none" stroke="currentColor" style={{ strokeWidth: 2 }} vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
