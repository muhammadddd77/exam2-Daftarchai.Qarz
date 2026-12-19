import { Plus } from "lucide-react";
import type { LucideIcon } from "lucide-react";
import Button from "./Button";

type Props = {
  icon?: LucideIcon;
  picture?: "people" | "archive";
  text: string;
  buttonText?: string;
  onClick?: () => void;
};

export default function EmptyState({ icon: Icon, picture, text, buttonText, onClick }: Props) {
  return (
    <div className="grid justify-items-center gap-4 py-12 text-center text-slate-500">
      {Icon && <p className="rounded-full bg-accent/15 p-5 text-accent"><Icon /></p>}
      {picture && (
        <svg viewBox="0 0 120 96" className="h-24 w-30" fill="none" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          {picture === "people" && (
            <>
              <circle cx="60" cy="34" r="14" className="stroke-ink" />
              <path d="M32 82c0-16 12-26 28-26s28 10 28 26" className="stroke-ink" />
              <circle cx="96" cy="26" r="6" className="stroke-accent" />
              <path d="M86 56c8 0 16 6 18 16" className="stroke-accent" />
              <path d="M24 56c-8 0-16 6-18 16" className="stroke-slate-300" />
            </>
          )}
          {picture === "archive" && (
            <>
              <rect x="18" y="20" width="84" height="20" rx="4" className="stroke-ink" />
              <path d="M24 40v38a6 6 0 0 0 6 6h60a6 6 0 0 0 6-6V40" className="stroke-ink" />
              <path d="M48 58l8 8 16-16" className="stroke-accent" />
            </>
          )}
        </svg>
      )}
      <p>{text}</p>
      {buttonText && onClick && (
        <Button onClick={onClick} color="orange"><Plus /> {buttonText}</Button>
      )}
    </div>
  );
}
