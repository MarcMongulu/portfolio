
const languageToggle = document.getElementById("languageToggle");

let currentLanguage = "fr";

languageToggle.addEventListener("click", () => {
  currentLanguage = currentLanguage === "fr" ? "en" : "fr";

  document.documentElement.lang = currentLanguage;

  document.querySelectorAll("[data-fr][data-en]").forEach(element => {
    element.textContent = element.dataset[currentLanguage];
  });

  languageToggle.textContent = currentLanguage === "fr" ? "EN ↗" : "FR ↗";
});
