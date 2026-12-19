export function changeTheme(theme: string) {
  document.documentElement.classList.toggle("dark", theme === "dark");
  localStorage.setItem("theme", theme);
}

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}
