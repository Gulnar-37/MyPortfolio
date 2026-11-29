document.addEventListener("DOMContentLoaded", function () {

    // Mobile navigation menu
    const menuIcon = document.getElementById("menuIcon");
    const navLinks = document.getElementById("navLinks");

    if (menuIcon && navLinks) {

        menuIcon.addEventListener("click", function () {

            navLinks.classList.toggle("show");

            if (navLinks.classList.contains("show")) {
                menuIcon.innerHTML =
                    '<i class="fa-solid fa-xmark"></i>';
            } else {
                menuIcon.innerHTML =
                    '<i class="fa-solid fa-bars"></i>';
            }

        });

    }


    // Close mobile menu after clicking a link
    document.querySelectorAll("#navLinks a").forEach(function (link) {

        link.addEventListener("click", function () {

            navLinks.classList.remove("show");

            menuIcon.innerHTML =
                '<i class="fa-solid fa-bars"></i>';

        });

    });


    // Home icon functionality
    const homeIcon = document.querySelector(".home-icon");

    if (homeIcon) {

        homeIcon.addEventListener("click", function (event) {

            event.preventDefault();

            window.scrollTo({
                top: 0,
                behavior: "smooth"
            });

        });

    }


    // Recommendation submission
    const recommendationForm =
        document.getElementById("recommendationForm");

    const recommendationList =
        document.getElementById("recommendationList");

    if (recommendationForm && recommendationList) {

        recommendationForm.addEventListener("submit", function (event) {

            event.preventDefault();

            const recommendationInput =
                document.getElementById("newRecommendation");

            const recommendation =
                recommendationInput.value.trim();

            if (recommendation === "") {
                return;
            }

            // Create a new recommendation
            const newCard = document.createElement("div");

            newCard.className = "recommendation-card";

            const message = document.createElement("p");
            message.textContent = '"' + recommendation + '"';

            newCard.appendChild(message);

            // Add recommendation to the page
            recommendationList.appendChild(newCard);

            // Clear input
            recommendationForm.reset();

            // Show popup ONLY after successful submission
            showPopup();

        });

    }


    // Active navigation link
    const sections = document.querySelectorAll("header, section");
    const links = document.querySelectorAll("#navLinks a");

    window.addEventListener("scroll", function () {

        let currentSection = "home";

        sections.forEach(function (section) {

            if (window.scrollY >= section.offsetTop - 120) {
                currentSection = section.id;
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


// Popup function
function showPopup() {

    alert("Thank you! Your recommendation has been added successfully.");

}
