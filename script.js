const contactForm = document.querySelector("#contact-form");
const submitBtn = document.querySelector("#submit-btn");
const warningText = document.querySelector("#form-warning");

if (contactForm && submitBtn) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault(); // Stop the page from refreshing

    // Reset previous button styles
    submitBtn.classList.remove("complete", "warning");

    // Check if all 'required' fields are filled out properly
    if (contactForm.checkValidity()) {
      submitBtn.classList.add("complete");
      submitBtn.textContent = "Sent!";
      if (warningText) warningText.textContent = "";
      contactForm.reset();
    } else {
      submitBtn.classList.add("warning");
      submitBtn.textContent = "⚠️ Complete Missing Fields";
      if (warningText) {
        warningText.textContent = "Warning: Please fill out all required fields.";
      }
    }
  });
}
const links = document.querySelectorAll("a");
links.forEach((link) => {
  link.addEventListener("click", (event) => {
    event.currentTarget.style.color = "Red";
  });
});
const toggleBioBtn = document.querySelector("#toggle-bio-btn");
const extraBio = document.querySelector("#extra-bio");

if (toggleBioBtn && extraBio) {
  toggleBioBtn.addEventListener("click", () => {
    extraBio.classList.toggle("hidden");

    if (extraBio.classList.contains("hidden")) {
      toggleBioBtn.textContent = "Show More About Me";
    } else {
      toggleBioBtn.textContent = "Show Less";
    }
  });
}
