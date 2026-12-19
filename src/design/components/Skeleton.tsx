export default function Skeleton({ className = "h-24" }: { className?: string }) {
  return <div className={"skeleton " + className} aria-hidden="true"></div>;
}
