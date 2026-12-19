import type { ReactNode } from "react";

type Props = { tone: "green" | "red" | "amber" | "gray"; children: ReactNode };

export default function Badge({ tone, children }: Props) {
  return <span className={"pill badge--" + tone}>{children}</span>;
}
