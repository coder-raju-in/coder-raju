
/* =====================================
   CODER RAJU.in
   LANGUAGE SYSTEM
===================================== */


/* =====================================
   1. LANGUAGE BUTTON
===================================== */

const languageBtn = document.getElementById("languageBtn");


/* =====================================
   2. CHANGE LANGUAGE
===================================== */

function changeLanguage(language) {

    document.documentElement.lang = language;

    const elements = document.querySelectorAll("[data-en][data-bn]");

    elements.forEach(function (element) {

        if (language === "bn") {

            element.textContent = element.dataset.bn;

        } else {

            element.textContent = element.dataset.en;

        }

    });


    /* UPDATE BUTTON */

    if (languageBtn) {

        languageBtn.textContent =
            language === "bn" ? "English" : "বাংলা";

    }


    /* SAVE LANGUAGE */

    try {

        localStorage.setItem("coderRajuLanguage", language);

    } catch (error) {

        console.warn("Language preference could not be saved.");

    }

}


/* =====================================
   3. LOAD SAVED LANGUAGE
===================================== */

let savedLanguage = "en";

try {

    savedLanguage =
        localStorage.getItem("coderRajuLanguage") || "en";

} catch (error) {

    console.warn("Saved language unavailable.");

}

changeLanguage(savedLanguage);


/* =====================================
   4. LANGUAGE BUTTON CLICK
===================================== */

if (languageBtn) {

    languageBtn.addEventListener("click", function () {

        const currentLanguage =
            document.documentElement.lang;

        const nextLanguage =
            currentLanguage === "en" ? "bn" : "en";

        changeLanguage(nextLanguage);

    });

}


/* =====================================
   5. LANGUAGE SYSTEM READY
===================================== */

console.log("CODER RAJU.in language system loaded.");
