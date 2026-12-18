import type { LucideIcon } from "lucide-react";

export default function Empty({ icon: Icon, text }: { icon: LucideIcon; text: string }) {
  return (
    <div className="grid justify-items-center gap-3 py-12 text-center text-slate-500">
      <p className="rounded-full bg-accent/15 p-5 text-accent"><Icon /></p>
      <p>{text}</p>
    </div>
  );
}
