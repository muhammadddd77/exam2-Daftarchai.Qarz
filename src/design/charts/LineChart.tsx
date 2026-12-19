export default function LineChart({ sums, height }: { sums: number[]; height: string }) {
  let max = 1;
  let min = 0;
  for (const sum of sums) {
    if (sum > max) max = sum;
    if (sum < min) min = sum;
  }

  let points = "";
  for (let i = 0; i < sums.length; i++) {
    const y = 95 - ((sums[i] - min) / (max - min)) * 90;
    points = points + i * 20 + "," + y + " ";
  }
  points = points.trim();

  return (
    <svg viewBox="0 0 220 100" preserveAspectRatio="none" className={"line-chart w-full " + height}>
      <polygon points={"0,100 " + points + " 220,100"} fill="currentColor" opacity="0.1" />
      <polyline points={points} fill="none" stroke="currentColor" vectorEffect="non-scaling-stroke" strokeLinejoin="round" />
    </svg>
  );
}
