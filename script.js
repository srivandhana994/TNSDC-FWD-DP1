// Smooth scroll to section
function scrollToSection(id) {
  document.getElementById(id).scrollIntoView({ behavior: "smooth" });
}

// Contact form (with success message)
document.getElementById("contactForm").addEventListener("submit", function (e) {
  e.preventDefault(); // Prevents page reload

  // Show success message
  alert("✅ Message sent successfully!");

  // Reset form fields
  this.reset();
});