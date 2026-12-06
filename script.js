
// MOBILE NAVIGATION

const menuToggle = document.querySelector(".menu-toggle");
const navLinks = document.querySelector(".nav-links");

menuToggle.addEventListener("click", function () {
  navLinks.classList.toggle("active");

  const icon = menuToggle.querySelector("i");

  if (navLinks.classList.contains("active")) {
    icon.classList.replace("fa-bars", "fa-xmark");
  } else {
    icon.classList.replace("fa-xmark", "fa-bars");
  }
});

// CLOSE MENU AFTER CLICKING A LINK

document.querySelectorAll(".nav-links a").forEach(link => {
  link.addEventListener("click", function () {
    navLinks.classList.remove("active");

    const icon = menuToggle.querySelector("i");
    icon.classList.replace("fa-xmark", "fa-bars");
  });
});

// REVEAL SECTIONS WHEN SCROLLING

const revealElements = document.querySelectorAll(
  ".section-heading, .about-main, .detail-card, .skill-card, .timeline-item, .project-card"
);

const observer = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add("show");
      observer.unobserve(entry.target);
    }
  });
}, {
  threshold: 0.12
});

revealElements.forEach(element => {
  element.classList.add("reveal");
  observer.observe(element);
});
