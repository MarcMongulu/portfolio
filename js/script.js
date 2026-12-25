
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
