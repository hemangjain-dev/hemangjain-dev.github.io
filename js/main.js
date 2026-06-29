document.addEventListener("DOMContentLoaded", () => {
  const toggleButton = document.getElementById("darkModeToggle");
  if (!toggleButton) return;

  const moonIcon = '<i class="fas fa-moon fa-sm"></i>';
  const sunIcon  = '<i class="fas fa-sun fa-sm"></i>';

  function applyTheme(theme) {
    if (theme === "dark") {
      document.body.classList.add("dark-mode");
      toggleButton.innerHTML = sunIcon;
    } else {
      document.body.classList.remove("dark-mode");
      toggleButton.innerHTML = moonIcon;
    }
  }

  const saved = localStorage.getItem("theme") ||
    (window.matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : "light");

  applyTheme(saved);

  toggleButton.addEventListener("click", () => {
    const isDark = document.body.classList.contains("dark-mode");
    const next   = isDark ? "light" : "dark";
    applyTheme(next);
    localStorage.setItem("theme", next);
  });
});
