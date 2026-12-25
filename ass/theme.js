const THEME_KEY = "nanallyTheme";
const themeToggle = document.createElement("button");

function applyTheme(theme) {
  const isDark = theme === "dark";
  document.body.classList.toggle("dark-theme", isDark);
  themeToggle.textContent = isDark ? "☀" : "☾";
  themeToggle.setAttribute("aria-label", isDark ? "Chuyển sang giao diện sáng" : "Chuyển sang giao diện tối");
  themeToggle.setAttribute("title", isDark ? "Giao diện sáng" : "Giao diện tối");
  themeToggle.setAttribute("aria-pressed", String(isDark));
}

themeToggle.type = "button";
themeToggle.className = "theme-toggle";
themeToggle.addEventListener("click", () => {
  const nextTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
  localStorage.setItem(THEME_KEY, nextTheme);
  applyTheme(nextTheme);
});

document.body.appendChild(themeToggle);

let savedTheme = "light";
try {
  savedTheme = localStorage.getItem(THEME_KEY) || "light";
} catch (error) {
  savedTheme = "light";
}
applyTheme(savedTheme);
