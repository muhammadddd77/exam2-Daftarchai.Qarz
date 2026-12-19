type Props = { name?: string; light?: boolean; className?: string };

export default function Avatar({ name, light, className = "" }: Props) {
  let lightClass = "";
  if (light) lightClass = "light";
  return <p className={"avatar " + lightClass + " " + className}>{name?.[0]}</p>;
}
