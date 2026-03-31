const themes = ["light", "dark", "neon"];
const themeLabels = {
  light: "Light",
  dark: "Dark",
  neon: "Neon",
};

function getCurrentTheme() {
  const attr = document.documentElement.getAttribute("data-theme");
  return themes.includes(attr) ? attr : "light";
}

function applyTheme(theme) {
  document.documentElement.setAttribute("data-theme", theme);

  const labelEl = document.querySelector(".theme-toggle__label");
  const indicatorEl = document.getElementById("themeIndicator");

  if (labelEl) labelEl.textContent = themeLabels[theme];
  if (indicatorEl) indicatorEl.textContent = themeLabels[theme];

  try {
    window.localStorage.setItem("preferred-theme", theme);
  } catch {
    // ignore storage errors
  }
}

function getNextTheme(current) {
  const index = themes.indexOf(current);
  const nextIndex = (index + 1) % themes.length;
  return themes[nextIndex];
}

window.addEventListener("DOMContentLoaded", () => {
  const toggle = document.getElementById("themeToggle");
  const yearEl = document.getElementById("year");

  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  let initialTheme = "light";
  try {
    const saved = window.localStorage.getItem("preferred-theme");
    if (saved && themes.includes(saved)) {
      initialTheme = saved;
    }
  } catch {
    // ignore storage errors
  }

  applyTheme(initialTheme);

  if (toggle) {
    toggle.addEventListener("click", () => {
      const current = getCurrentTheme();
      const next = getNextTheme(current);
      applyTheme(next);
    });
  }
});

