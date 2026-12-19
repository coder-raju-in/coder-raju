
/* =====================================
   CODER RAJU.in
   MAIN JAVASCRIPT
===================================== */


/* =====================================
   1. MOBILE NAVIGATION
===================================== */

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

if (menuBtn && nav) {

    menuBtn.addEventListener("click", function () {

        const isOpen = nav.classList.toggle("active");

        menuBtn.setAttribute("aria-expanded", isOpen);

        menuBtn.setAttribute(
            "aria-label",
            isOpen ? "Close menu" : "Open menu"
        );

        menuBtn.textContent = isOpen ? "✕" : "☰";

    });

    const navLinks = nav.querySelectorAll("a");

    navLinks.forEach(function (link) {

        link.addEventListener("click", function () {

            nav.classList.remove("active");

            menuBtn.setAttribute("aria-expanded", "false");

            menuBtn.setAttribute("aria-label", "Open menu");

            menuBtn.textContent = "☰";

        });

    });

}


/* =====================================
   2. DARK / LIGHT THEME
===================================== */

const themeBtn = document.getElementById("themeBtn");

function applyTheme(theme) {

    if (theme === "light") {

        document.body.classList.add("light-theme");

        if (themeBtn) {
            themeBtn.textContent = "🌙";
            themeBtn.setAttribute("aria-label", "Switch to dark mode");
        }

    } else {

        document.body.classList.remove("light-theme");

        if (themeBtn) {
            themeBtn.textContent = "☀️";
            themeBtn.setAttribute("aria-label", "Switch to light mode");
        }

    }

    try {
        localStorage.setItem("coderRajuTheme", theme);
    } catch (error) {
        console.warn("Theme preference could not be saved.");
    }

}


/* LOAD SAVED THEME */

let savedTheme = "dark";

try {
    savedTheme = localStorage.getItem("coderRajuTheme") || "dark";
} catch (error) {
    console.warn("Saved theme unavailable.");
}

applyTheme(savedTheme);


/* THEME BUTTON */

if (themeBtn) {

    themeBtn.addEventListener("click", function () {

        const isLight = document.body.classList.contains("light-theme");

        applyTheme(isLight ? "dark" : "light");

    });

}


/* =====================================
   3. CURRENT YEAR
===================================== */

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


/* =====================================
   4. PWA SERVICE WORKER
===================================== */

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function () {

        navigator.serviceWorker.register("./sw.js", {
            scope: "./"
        })

        .then(function (registration) {

            console.log(
                "CODER RAJU.in Service Worker registered:",
                registration.scope
            );

        })

        .catch(function (error) {

            console.error(
                "Service Worker registration failed:",
                error
            );

        });

    });

}


/* =====================================
   5. WEBSITE READY
===================================== */

console.log("CODER RAJU.in website loaded successfully.");
