
/**
 * EmpresaD1 — Theme Controller
 */

const STORAGE_KEY = "empresad1.theme";
const root = document.documentElement;
const toggle = document.getElementById("theme-toggle");

function getPreferredTheme() {
    try {
        const savedTheme = localStorage.getItem(STORAGE_KEY);

        if (savedTheme === "light" || savedTheme === "dark") {
            return savedTheme;
        }
    } catch {
        // Storage may be unavailable.
    }

    return window.matchMedia("(prefers-color-scheme: dark)")
        .matches
        ? "dark"
        : "light";
}

function applyTheme(theme) {
    const normalizedTheme = theme === "dark" ? "dark" : "light";
    const isDark = normalizedTheme === "dark";

    root.setAttribute("data-bs-theme", normalizedTheme);

    if (toggle) {
        toggle.setAttribute("aria-pressed", String(isDark));

        const icon = document.createElement("i");

        icon.className = isDark
            ? "bi bi-sun me-2"
            : "bi bi-moon-stars me-2";

        icon.setAttribute("aria-hidden", "true");

        toggle.replaceChildren(
            icon,
            document.createTextNode(
                isDark ? "Tema claro" : "Tema oscuro"
            )
        );
    }
}

function saveTheme(theme) {
    try {
        localStorage.setItem(STORAGE_KEY, theme);
    } catch {
        // Theme switching remains available without storage.
    }
}

applyTheme(getPreferredTheme());

toggle?.addEventListener("click", () => {
    const currentTheme = root.getAttribute("data-bs-theme");

    const nextTheme = currentTheme === "dark"
        ? "light"
        : "dark";

    applyTheme(nextTheme);
    saveTheme(nextTheme);
});
