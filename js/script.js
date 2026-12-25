
const languageButton = document.getElementById("language");
let currentLanguage = "fr";

languageButton.addEventListener("click", () => {
    currentLanguage = currentLanguage === "fr" ? "en" : "fr";

    document.documentElement.lang = currentLanguage;

    document.querySelectorAll("[data-fr][data-en]").forEach(element => {
        element.innerHTML = element.dataset[currentLanguage];
    });

    languageButton.textContent = currentLanguage === "fr" ? "EN ↗" : "FR ↗";

    document.title = "Marc Mongulu — Portfolio";
});

// Mode sombre (par défaut) et mode clair
const themeButton = document.createElement("button");
themeButton.id = "theme";
themeButton.type = "button";
languageButton.before(themeButton);

function themeLabel() {
    const light = document.documentElement.dataset.theme === "light";
    const labels = currentLanguage === "fr" ? ["CLAIR", "SOMBRE"] : ["LIGHT", "DARK"];
    themeButton.textContent = light ? labels[1] : labels[0];
}

try {
    if (localStorage.getItem("theme") === "light") {
        document.documentElement.dataset.theme = "light";
    }
} catch (error) {}
themeLabel();

themeButton.addEventListener("click", () => {
    const root = document.documentElement;
    const theme = root.dataset.theme === "light" ? "dark" : "light";
    root.dataset.theme = theme;
    try {
        localStorage.setItem("theme", theme);
    } catch (error) {}
    themeLabel();
});

languageButton.addEventListener("click", themeLabel);
