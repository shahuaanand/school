// CONTACT FORM

const contactForm = document.getElementById("contactForm");

contactForm.addEventListener("submit", function (event) {
    // Stop page from refreshing
    event.preventDefault();

    // Show success message
    alert("Thank you! Your message has been submitted successfully.");

    // Clear the form
    contactForm.reset();
});

// MOBILE NAVBAR

const navLinks = document.querySelectorAll(".nav-link");

navLinks.forEach(function (link) {
    link.addEventListener("click", function () {
        const menu = document.getElementById("menu");

        // Close mobile menu
        if (menu.classList.contains("show")) {
            new bootstrap.Collapse(menu).hide();
        }
    });
});

// SCROLL ANIMATION

const cards = document.querySelectorAll(
    ".program-card, .teacher-card, .facility-card",
);

// Create scroll observer
const observer = new IntersectionObserver(function (entries) {
    entries.forEach(function (entry) {
        // If card is visible
        if (entry.isIntersecting) {
            entry.target.style.opacity = "1";

            entry.target.style.transform = "translateY(0)";
        }
    });
});

// Add animation to all cards
cards.forEach(function (card) {
    // Card starts hidden
    card.style.opacity = "0";

    card.style.transform = "translateY(40px)";

    card.style.transition = "all 0.7s ease";

    // Watch card
    observer.observe(card);
});
