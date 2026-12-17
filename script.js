
// ========================================
// PIXELPULSE - THE VISIBILITY ENGINE
// JavaScript functionality
// ========================================


// 1. MOBILE NAVIGATION

const menuButton = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

if (menuButton && navLinks) {

    menuButton.addEventListener("click", () => {

        const isOpen = navLinks.classList.toggle("open");

        menuButton.setAttribute(
            "aria-expanded",
            String(isOpen)
        );

        menuButton.setAttribute(
            "aria-label",
            isOpen ? "Close navigation" : "Open navigation"
        );

    });

    // Close mobile menu after clicking a link

    navLinks.querySelectorAll("a").forEach((link) => {

        link.addEventListener("click", () => {

            navLinks.classList.remove("open");

            menuButton.setAttribute("aria-expanded", "false");

            menuButton.setAttribute(
                "aria-label",
                "Open navigation"
            );

        });

    });

}


// 2. ACTIVE NAVIGATION LINK

const sections = document.querySelectorAll("main section[id]");

const sectionObserver = new IntersectionObserver((entries) => {

    entries.forEach((entry) => {

        if (entry.isIntersecting) {

            document.querySelectorAll('.nav-links a[href^="#"]')
                .forEach((link) => {

                    link.classList.toggle(
                        "active",
                        link.getAttribute("href") === `#${entry.target.id}`
                    );

                });

        }

    });

}, {
    rootMargin: "-35% 0px -55% 0px"
});

sections.forEach((section) => {

    sectionObserver.observe(section);

});


// 3. AUTOMATIC COPYRIGHT YEAR

const yearElement = document.getElementById("year");

if (yearElement) {

    yearElement.textContent = new Date().getFullYear();

}


// 4. CONTACT / ENQUIRY FORM

const enquiryForm = document.getElementById("enquiry-form");

const formMessage = document.getElementById("form-message");

if (enquiryForm && formMessage) {

    enquiryForm.addEventListener("submit", (event) => {

        event.preventDefault();

        // Check whether all required fields are valid

        if (!enquiryForm.reportValidity()) {

            return;

        }

        // Collect form information

        const formData = new FormData(enquiryForm);

        const name = String(formData.get("name")).trim();

        const email = String(formData.get("email")).trim();

        const service = String(formData.get("service")).trim();

        const message = String(formData.get("message")).trim();


        // Prepare email subject and content

        const subject = encodeURIComponent(
            `PIXELPULSE enquiry — ${service}`
        );

        const body = encodeURIComponent(

            `Hello PIXELPULSE,

My name is ${name}.

Email: ${email}

Service: ${service}

Project details:

${message}

Thank you.`

        );


        // Display confirmation

        formMessage.textContent =
            "Your email draft is ready. Choose your email app to send it.";


        // Open the user's email application

        window.location.href =
            `mailto:hello@pixelpulse.example?subject=${subject}&body=${body}`;

    });

}
