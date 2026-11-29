// Mohammad Imran — Portfolio
// Small JavaScript only. No framework, no build step.

// 1. Mobile menu toggle
var menuToggle = document.getElementById("menu-toggle");
var navLinks = document.getElementById("nav-links");

if (menuToggle && navLinks) {
  menuToggle.addEventListener("click", function () {
    var open = navLinks.classList.toggle("open");
    menuToggle.setAttribute("aria-expanded", open ? "true" : "false");
    menuToggle.textContent = open ? "✕" : "☰";
  });

  // Close the menu after tapping a link (mobile only)
  navLinks.addEventListener("click", function (event) {
    if (event.target.tagName === "A") {
      navLinks.classList.remove("open");
      menuToggle.setAttribute("aria-expanded", "false");
      menuToggle.textContent = "☰";
    }
  });
}

// 2. Current year in the footer
var yearEl = document.getElementById("year");
if (yearEl) {
  yearEl.textContent = new Date().getFullYear();
}

// 3. Contact form — opens the visitor's email app (mailto).
//    This website has no server, so the form cannot send mail by itself.
var form = document.getElementById("contact-form");
if (form) {
  form.addEventListener("submit", function (event) {
    event.preventDefault();
    var name = document.getElementById("name").value.trim();
    var email = document.getElementById("email").value.trim();
    var message = document.getElementById("message").value.trim();
    var subject = encodeURIComponent("Portfolio contact from " + name);
    var body = encodeURIComponent(message + "\n\nFrom: " + name + " (" + email + ")");
    window.location.href =
      "mailto:irman786manihar@gmail.com?subject=" + subject + "&body=" + body;
  });
}
