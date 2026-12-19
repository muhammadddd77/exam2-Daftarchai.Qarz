import type { ButtonHTMLAttributes } from "react";

type Props = ButtonHTMLAttributes<HTMLButtonElement> & { color?: "blue" | "orange" | "white" | "red" | "green" };

export default function Button({ color = "blue", className = "", ...props }: Props) {
  const colorClass = color === "blue" ? "" : color;
  return <button className={"button " + colorClass + " " + className} {...props} />;
}
