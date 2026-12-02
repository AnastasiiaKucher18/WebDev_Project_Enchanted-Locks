
// Get the form and input elements
const form = document.getElementById("contactForm");
const nameInput = document.getElementById("name");
const formMessage = document.getElementById("formMessage");

// Check the name when the user submits the form
form.addEventListener("submit", function(event) {

    // Remove extra spaces
    const nameValue = nameInput.value.trim();

    // Check if the name contains at least 2 characters
    if (nameValue.length < 2) {

        event.preventDefault();

        nameInput.setCustomValidity("Name must contain at least 2 characters.");
        nameInput.reportValidity();

    } else {

        nameInput.setCustomValidity("");

        // Prevent the page from reloading
        event.preventDefault();

        formMessage.textContent = "Thank you! Your message has been received.";
        formMessage.style.color = "#385B36";

        form.reset();
    }

});

// Clear the custom error when the user changes the name
nameInput.addEventListener("input", function() {
    nameInput.setCustomValidity("");
});
