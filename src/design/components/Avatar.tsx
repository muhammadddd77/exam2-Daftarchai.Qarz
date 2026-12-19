type Props = { name?: string; light?: boolean; className?: string };

export default function Avatar({ name, light, className = "" }: Props) {
  const lightClass = light ? "light" : "";
  return <p className={"avatar " + lightClass + " " + className}>{name?.[0]}</p>;
}
