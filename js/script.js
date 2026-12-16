
/* =========================================
   1. AUTOMATIC COPYRIGHT YEAR
========================================= */

const currentYear = document.getElementById("currentYear");

if (currentYear) {
    currentYear.textContent = new Date().getFullYear();
}


/* =========================================
   2. MOBILE NAVIGATION MENU
========================================= */

const navbarLinks = document.querySelectorAll(".navbar-nav .nav-link");

const navbarCollapse = document.getElementById("navbarNav");

navbarLinks.forEach(function (link) {

    link.addEventListener("click", function () {

        if (navbarCollapse.classList.contains("show")) {

            const bootstrapCollapse =
                bootstrap.Collapse.getOrCreateInstance(navbarCollapse);

            bootstrapCollapse.hide();

        }

    });

});


/* =========================================
   3. ACTIVE NAVIGATION LINK
========================================= */

const sections = document.querySelectorAll("section[id]");

function updateActiveNavigation() {

    let currentSection = "";

    sections.forEach(function (section) {

        const sectionTop = section.offsetTop - 150;

        if (window.scrollY >= sectionTop) {
            currentSection = section.getAttribute("id");
        }

    });


    navbarLinks.forEach(function (link) {

        link.classList.remove("active");

        const linkTarget = link.getAttribute("href");

        if (linkTarget === "#" + currentSection) {
            link.classList.add("active");
        }

    });

}

window.addEventListener("scroll", updateActiveNavigation);

updateActiveNavigation();


/* =========================================
   4. NAVBAR SCROLL EFFECT
========================================= */

const navbar = document.querySelector(".navbar");

window.addEventListener("scroll", function () {

    if (window.scrollY > 50) {

        navbar.style.padding = "10px 0";

    } else {

        navbar.style.padding = "18px 0";

    }

});


/* =========================================
   5. CONTACT FORM - FASTAPI CONNECTION
========================================= */

const contactForm = document.getElementById("contactForm");

const formStatus = document.getElementById("formStatus");


contactForm.addEventListener("submit", async function (event) {

    // Stop the browser from reloading the page.
    event.preventDefault();


    // Get the submit button.
    const submitButton = contactForm.querySelector(
        'button[type="submit"]'
    );


    // Collect information from the form.
    const contactData = {

        name: document.getElementById("name").value.trim(),

        email: document.getElementById("email").value.trim(),

        subject: document.getElementById("subject").value.trim(),

        message: document.getElementById("message").value.trim()

    };


    // Show a loading message.
    submitButton.disabled = true;

    submitButton.textContent = "Sending...";

    formStatus.textContent = "";


    try {

        // Send the form data to our FastAPI backend.
        const response = await fetch(
            "https://my-portfolio-il7e.onrender.com/contact",
            {
                method: "POST",

                headers: {
                    "Content-Type": "application/json"
                },

                body: JSON.stringify(contactData)
            }
        );


        // Convert the backend response into JavaScript data.
        const result = await response.json();


        // Check whether the backend accepted the message.
        if (!response.ok) {

            throw new Error(
                result.detail || "Something went wrong."
            );

        }


        // Display success message.
        formStatus.textContent = result.message;

        formStatus.className = "mt-3 text-success";


        // Clear the form after successful submission.
        contactForm.reset();


    } catch (error) {

        // Display error if the request fails.
        formStatus.textContent =
            error.message || "Unable to send your message. Please try again.";

        formStatus.className = "mt-3 text-danger";


    } finally {

        // Enable the button again.
        submitButton.disabled = false;

        submitButton.textContent = "Send Message";

    }

});





/* =========================================
   6. CONSOLE MESSAGE
========================================= */

console.log("Welcome to Sishir's Portfolio!");
