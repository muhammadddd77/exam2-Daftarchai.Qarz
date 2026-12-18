import { useEffect, useState } from "react";
import { showNumber } from "../lib/format";

export default function CountUp({ value }: { value: number }) {
  const [step, setStep] = useState(0);

  useEffect(() => {
    if (step === 30) return;
    const timer = setTimeout(() => setStep(step + 1), 30);
    return () => clearTimeout(timer);
  }, [step]);

  if (step < 30) return showNumber(Math.round((value * step) / 30));

  const [whole, cents] = showNumber(value).split(",");
  return <span className="whitespace-nowrap">{whole}{cents && <small className="cents">,{cents}</small>}</span>;
}
