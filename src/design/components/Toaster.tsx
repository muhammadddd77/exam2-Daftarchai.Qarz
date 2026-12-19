import { useEffect, useState } from "react";
import { CircleCheck } from "lucide-react";

export default function Toaster() {
  const [text, setText] = useState("");

  useEffect(() => {
    let timer = 0;

    function handleToast(event: Event) {
      setText((event as CustomEvent<string>).detail);
      window.clearTimeout(timer);
      timer = window.setTimeout(() => setText(""), 3000);
    }

    window.addEventListener("toast", handleToast);
    return () => {
      window.removeEventListener("toast", handleToast);
      window.clearTimeout(timer);
    };
  }, []);

  if (!text) return null;

  return (
    <div role="status" aria-live="polite" className="toast">
      <CircleCheck className="size-5 text-green-600" /> {text}
    </div>
  );
}
