// Mobile Navigation

const menuBtn = document.getElementById("menuBtn");
const nav = document.getElementById("nav");

menuBtn.addEventListener("click", function () {
    nav.classList.toggle("active");
});


// Close Menu After Clicking

const navLinks = document.querySelectorAll(".nav a");

navLinks.forEach(function (link) {

    link.addEventListener("click", function () {
        nav.classList.remove("active");
    });

});


// Automatic Year

document.getElementById("year").textContent =
    new Date().getFullYear();
