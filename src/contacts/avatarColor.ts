const colors = [
  "bg-ink text-white",
  "bg-green-700 text-white",
  "bg-red-600 text-white",
  "bg-amber-700 text-white",
  "bg-slate-500 text-white",
  "bg-accent text-black",
];

export default function getAvatarColor(name: string) {
  let sum = 0;
  for (const letter of name) {
    sum = sum + letter.charCodeAt(0);
  }
  return colors[sum % colors.length];
}
