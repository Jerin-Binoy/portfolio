// Set footer year
document.getElementById("year").textContent = new Date().getFullYear();

// Simple typewriter effect for hero text
document.addEventListener("DOMContentLoaded", function () {
  const el = document.getElementById("typewriter");
  if (el) {
    const text = el.getAttribute("data-text") || "";
    let i = 0;

    function type() {
      if (i <= text.length) {
        el.textContent = text.slice(0, i);
        i++;
        setTimeout(type, 80);
      }
    }

    type();
  }
});

// Smooth scroll with header offset
document.addEventListener("DOMContentLoaded", function () {
  const links = document.querySelectorAll('a[href^="#"]');
  const header = document.querySelector("header");

  function getHeaderHeight() {
    return header ? header.offsetHeight : 0;
  }

  links.forEach((link) => {
    link.addEventListener("click", function (e) {
      const targetId = this.getAttribute("href");
      if (!targetId || targetId === "#") return;

      const target = document.querySelector(targetId);
      if (!target) return;

      e.preventDefault();

      const rect = target.getBoundingClientRect();
      const offsetTop = rect.top + window.pageYOffset - getHeaderHeight() - 8;

      window.scrollTo({
        top: offsetTop,
        behavior: "smooth",
      });
    });
  });
});

// Scroll reveal for sections
document.addEventListener("DOMContentLoaded", function () {
  const reveals = document.querySelectorAll(".reveal");

  if (!("IntersectionObserver" in window) || reveals.length === 0) {
    reveals.forEach((el) => el.classList.add("visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("visible");
          observer.unobserve(entry.target);
        }
      });
    },
    {
      threshold: 0.15,
    }
  );

  reveals.forEach((el) => observer.observe(el));
});

// Project filter by tag
document.addEventListener("DOMContentLoaded", function () {
  const buttons = document.querySelectorAll(".filter-btn");
  const cards = document.querySelectorAll(".project-card");

  if (buttons.length === 0 || cards.length === 0) return;

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.getAttribute("data-filter");

      buttons.forEach((b) => b.classList.remove("active"));
      btn.classList.add("active");

      cards.forEach((card) => {
        const tags = (card.getAttribute("data-tags") || "").toLowerCase();
        if (filter === "all") {
          card.style.display = "";
        } else {
          card.style.display = tags.includes(filter) ? "" : "none";
        }
      });
    });
  });
});

// Copy email to clipboard button
document.addEventListener("DOMContentLoaded", function () {
  const copyBtn = document.getElementById("copy-email");
  const emailText = document.getElementById("email-text");
  const status = document.getElementById("copy-status");

  if (!copyBtn || !emailText || !status) return;

  copyBtn.addEventListener("click", async function () {
    const email = emailText.textContent.trim();
    try {
      if (navigator.clipboard && navigator.clipboard.writeText) {
        await navigator.clipboard.writeText(email);
      }
      status.style.display = "block";
      status.textContent = "Email copied!";
      setTimeout(() => {
        status.style.display = "none";
      }, 2000);
    } catch (err) {
      status.style.display = "block";
      status.textContent = "Could not copy email.";
      setTimeout(() => {
        status.style.display = "none";
      }, 2000);
    }
  });
});

// Show quick status on form submit
document.addEventListener("DOMContentLoaded", function () {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form || !status) return;

  form.addEventListener("submit", () => {
    status.style.display = "block";
    status.textContent = "Sending your message...";
  });
});
