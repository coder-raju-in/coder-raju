
/* =====================================
   CODER RAJU.in
   LANGUAGE SYSTEM
===================================== */

(function () {
  "use strict";

  const languageBtn = document.getElementById("languageBtn");

  function changeLanguage(language) {
    language = language === "bn" ? "bn" : "en";

    document.documentElement.lang = language;

    document.querySelectorAll("[data-en][data-bn]")
      .forEach(function (element) {
        element.textContent =
          language === "bn"
            ? element.dataset.bn
            : element.dataset.en;
      });

    if (languageBtn) {
      languageBtn.textContent =
        language === "bn" ? "English" : "বাংলা";
    }

    try {
      localStorage.setItem("coderRajuLanguage", language);
    } catch (error) {
      console.warn("Language preference could not be saved.");
    }

    document.dispatchEvent(
      new CustomEvent("coderRajuLanguageChanged", {
        detail: { language: language }
      })
    );
  }

  let savedLanguage = "en";

  try {
    savedLanguage =
      localStorage.getItem("coderRajuLanguage") || "en";
  } catch (error) {
    console.warn("Saved language unavailable.");
  }

  changeLanguage(savedLanguage);

  if (languageBtn) {
    languageBtn.addEventListener("click", function () {
      const currentLanguage =
        document.documentElement.lang;

      changeLanguage(
        currentLanguage === "en" ? "bn" : "en"
      );
    });
  }

  window.changeLanguage = changeLanguage;

  console.log("CODER RAJU.in language system loaded.");

})();
