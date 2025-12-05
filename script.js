// Initialize Lucide Icons
lucide.createIcons();

// === Toggle Mobile Menu ===
const mobileBtn = document.getElementById("mobile-menu-btn");
const mobileMenu = document.getElementById("mobile-menu");

mobileBtn.addEventListener("click", () => {
  mobileMenu.classList.toggle("hidden");
  mobileMenu.style.display = mobileMenu.classList.contains("hidden")
    ? "none"
    : "flex";
});

// === Contact Form Validation ===
const form = document.getElementById("contact-form");
const status = document.getElementById("form-status");

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const name = document.getElementById("name").value.trim();
  const email = document.getElementById("email").value.trim();
  const message = document.getElementById("message").value.trim();

  // Validation
  if (!name || !email || !message) {
    status.textContent = "⚠️ Please fill out all fields.";
    status.style.color = "#f87171";
    return;
  }

  if (!/^[^\\s@]+@[^\\s@]+\\.[^\\s@]+$/.test(email)) {
    status.textContent = "⚠️ Invalid email address.";
    status.style.color = "#f87171";
    return;
  }

  status.textContent = "✅ Message sent successfully!";
  status.style.color = "#4ade80";
  form.reset();
});

// === Active Navigation Highlight on Scroll ===
const sections = document.querySelectorAll("section");
const navLinks = document.querySelectorAll(".nav-links a");

window.addEventListener("scroll", () => {
  let current = "";

  sections.forEach((section) => {
    const sectionTop = section.offsetTop - 100;
    const sectionHeight = section.clientHeight;
    if (scrollY >= sectionTop && scrollY < sectionTop + sectionHeight) {
      current = section.getAttribute("id");
    }
  });

  navLinks.forEach((link) => {
    link.classList.remove("active");
    if (link.getAttribute("href").includes(current)) {
      link.classList.add("active");
    }
  });
});
// === Skill Image + Text Typing Animation ===
const skillCards = document.querySelectorAll(".skill-card");
const skillImageBox = document.querySelector(".skill-image-box");
const skillImage = document.getElementById("skill-image");
const skillDescription = document.getElementById("skill-description");

skillCards.forEach(card => {
  card.addEventListener("click", () => {
    const imagePath = card.getAttribute("data-image");
    const text = card.getAttribute("data-description");

    // If same skill clicked, hide content
    if (skillImageBox.classList.contains("active") && skillImage.src.includes(imagePath)) {
      skillImageBox.classList.add("hidden");
      skillImageBox.classList.remove("active");
      skillDescription.classList.add("hidden");
      skillDescription.classList.remove("show", "typing");
      skillDescription.textContent = "";
      return;
    }

    // Show new image
    skillImage.src = imagePath;
    skillImageBox.classList.remove("hidden");
    skillImageBox.classList.add("active");

    // Typing animation for text
    skillDescription.classList.remove("hidden", "typing", "show");
    skillDescription.textContent = "";
    let index = 0;
    const typingSpeed = 40; // smaller = faster typing

    function type() {
      if (index < text.length) {
        skillDescription.textContent += text.charAt(index);
        index++;
        setTimeout(type, typingSpeed);
      } else {
        skillDescription.classList.add("typing");
      }
    }

    skillDescription.classList.add("show");
    type();
  });
});
