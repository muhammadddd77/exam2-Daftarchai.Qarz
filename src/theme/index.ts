import "./theme.css";

if (localStorage.getItem("theme") === "dark") {
  document.documentElement.classList.add("dark");
}
