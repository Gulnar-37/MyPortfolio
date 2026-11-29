
// Wait until the page is completely loaded

document.addEventListener("DOMContentLoaded", function () {

    // SELECT NAVIGATION ELEMENTS

    const menuIcon = document.getElementById("menuIcon");
    const navLinks = document.getElementById("navLinks");

    // MOBILE MENU TOGGLE

    menuIcon.addEventListener("click", function () {

        navLinks.classList.toggle("show");

        // Change menu icon
        if (navLinks.classList.contains("show")) {

            menuIcon.innerHTML = '<i class="fa-solid fa-xmark"></i>';

        } else {

            menuIcon.innerHTML = '<i class="fa-solid fa-bars"></i>';

        }

    });


    // CLOSE MENU AFTER CLICKING A NAVIGATION LINK

    const links = document.querySelectorAll("#navLinks a");

    links.forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuIcon.innerHTML = '<i class="fa-solid fa-bars"></i>';

        });

    });


    // HOME ICON FUNCTIONALITY

    const homeIcon = document.querySelector(".home-icon");

    homeIcon.addEventListener("click", function (event) {

        event.preventDefault();

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });


    // ACTIVE NAVIGATION LINK ON SCROLL

    const sections = document.querySelectorAll("header, section");

    window.addEventListener("scroll", function () {

        let currentSection = "home";

        sections.forEach(function (section) {

            const sectionTop = section.offsetTop - 120;

            if (window.scrollY >= sectionTop) {

                currentSection = section.getAttribute("id");

            }

        });


        links.forEach(function (link) {

            link.classList.remove("active");

            if (link.getAttribute("href") === "#" + currentSection) {

                link.classList.add("active");

            }

        });

    });

});
