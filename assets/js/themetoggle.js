const themeButton = document.getElementById("dark-mode-toggle");
const sunIcon = themeButton ? themeButton.innerHTML : "";
const moonIcon = `<svg class="feather" viewBox="0 0 24 24" fill="none" stroke="#ffffff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">
    <path d="M21 12.79A9 9 0 1 1 11.21 3 7 7 0 0 0 21 12.79z"></path>
</svg>`;

function updateThemeIcon(mode) {
    if (!themeButton) return;

    themeButton.innerHTML = mode === "dark" ? moonIcon : sunIcon;
    themeButton.dataset.theme = mode;
}

function applyTheme(mode) {
    document.documentElement.dataset.theme = mode;
    // Older pages switch the stylesheet itself instead of scoping its rules.
    const darkModeStyle = document.getElementById("darkModeStyle");
    if (darkModeStyle) {
        darkModeStyle.media = mode === "dark" ? "all" : "not all";
        if (mode === "dark") darkModeStyle.disabled = false;
    }
    updateThemeIcon(mode);
}

function setTheme(mode) {
    applyTheme(mode);
    try {
        localStorage.setItem("theme-storage", mode);
    } catch {
        // The toggle still works for the current page without storage.
    }
}

function toggleTheme() {
    setTheme(document.documentElement.dataset.theme === "dark" ? "light" : "dark");
}

function getStoredTheme() {
    try {
        return localStorage.getItem("theme-storage") === "dark" ? "dark" : "light";
    } catch {
        return "light";
    }
}

applyTheme(document.documentElement.dataset.theme || getStoredTheme());
