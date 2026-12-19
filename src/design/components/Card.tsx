import type { ReactNode } from "react";

type Props = { title?: string; action?: ReactNode; className?: string; children: ReactNode };

export default function Card({ title, action, className = "", children }: Props) {
  return (
    <div className={"card " + className}>
      {title && (
        <div className="card-header">
          <h2 className="subtitle">{title}</h2>
          {action}
        </div>
      )}
      {children}
    </div>
  );
}
