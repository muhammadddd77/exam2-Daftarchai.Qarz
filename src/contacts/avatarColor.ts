export default function getAvatarColor(name: string) {
  let sum = 0;
  for (const letter of name) {
    sum = sum + letter.charCodeAt(0);
  }
  return "avatar-" + ((sum % 6) + 1);
}
