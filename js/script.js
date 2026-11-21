
// ==========================
// Greeting Message
// ==========================

const greeting = document.getElementById("greeting");
const hour = new Date().getHours();

if (hour < 12) {
  greeting.textContent =
    "Good morning! Welcome to my portfolio.";
} else if (hour < 18) {
  greeting.textContent =
    "Good afternoon! Welcome to my portfolio.";
} else {
  greeting.textContent =
    "Good evening! Welcome to my portfolio.";
}


// ==========================
// Dark / Light Mode
// Using localStorage
// ==========================

const themeButton = document.getElementById("themeButton");

// Load saved theme when the page opens
const savedTheme = localStorage.getItem("portfolioTheme");

if (savedTheme === "dark") {
  document.body.classList.add("dark-mode");
  themeButton.textContent = "Light Mode";
} else {
  themeButton.textContent = "Dark Mode";
}

// Change and save theme when clicked
themeButton.addEventListener("click", function () {

  document.body.classList.toggle("dark-mode");

  const isDark = document.body.classList.contains("dark-mode");

  if (isDark) {
    themeButton.textContent = "Light Mode";
    localStorage.setItem("portfolioTheme", "dark");
  } else {
    themeButton.textContent = "Dark Mode";
    localStorage.setItem("portfolioTheme", "light");
  }

});



const filterButtons = document.querySelectorAll(".filter-btn");
const projectCards = document.querySelectorAll(".project-card");
const noProjectsMessage =
  document.getElementById("noProjectsMessage");

filterButtons.forEach(function (button) {

  button.addEventListener("click", function () {

    const selectedCategory = button.dataset.filter;
    let visibleProjects = 0;

    // Update active filter button
    filterButtons.forEach(function (btn) {
      btn.classList.remove("active");
      btn.setAttribute("aria-pressed", "false");
    });

    button.classList.add("active");
    button.setAttribute("aria-pressed", "true");

    // Show or hide matching projects
    projectCards.forEach(function (card) {

      const projectCategory = card.dataset.category;

      if (
        selectedCategory === "all" ||
        projectCategory === selectedCategory
      ) {
        card.hidden = false;
        visibleProjects++;
      } else {
        card.hidden = true;
      }

    });

    // Display an empty-state message if necessary
    noProjectsMessage.hidden = visibleProjects !== 0;

  });

});


// ==========================
// Contact Form Validation
// ==========================

const contactForm = document.getElementById("contactForm");
const formMessage = document.getElementById("formMessage");

contactForm.addEventListener("submit", function (event) {

  event.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  formMessage.classList.remove("success", "error");

  // Check for empty fields
  if (!name || !email || !message) {
    formMessage.textContent =
      "Please fill in all fields before submitting.";
    formMessage.classList.add("error");
    return;
  }

  // Validate email format
  const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

  if (!emailPattern.test(email)) {
    formMessage.textContent =
      "Please enter a valid email address.";
    formMessage.classList.add("error");
    return;
  }

  // Successful validation
  formMessage.textContent =
    "Thank you, " + name +
    "! Your form has been validated successfully.";

  formMessage.classList.add("success");

  // No backend is connected, so no email is sent
  contactForm.reset();

});
