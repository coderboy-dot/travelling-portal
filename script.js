document.addEventListener("DOMContentLoaded", function () {

  /* ===============================
     1. NAVBAR SCROLL EFFECT
  =============================== */
  const navbar = document.querySelector(".navbar");

  window.addEventListener("scroll", function () {
    if (window.scrollY > 50) {
      navbar.classList.add("navbar-scrolled");
    } else {
      navbar.classList.remove("navbar-scrolled");
    }
  });


  /* ===============================
     2. SMOOTH SCROLL (ANCHOR LINKS)
  =============================== */
  document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener("click", function (e) {
      e.preventDefault();
      document.querySelector(this.getAttribute("href"))
        .scrollIntoView({ behavior: "smooth" });
    });
  });


  /* ===============================
     3. HERO SLIDER AUTO CONTROL
     (Bootstrap Carousel)
  =============================== */
  const heroSlider = document.querySelector("#heroSlider");
  if (heroSlider) {
    const carousel = new bootstrap.Carousel(heroSlider, {
      interval: 4000,   // 4 seconds
      ride: "carousel",
      pause: true
    });
  }


  /* ===============================
     4. ABOUT US TABS
  =============================== */
  const tabButtons = document.querySelectorAll(".about-tab-btn");
  const tabContents = document.querySelectorAll(".about-tab-content");

  if (tabButtons.length > 0) {
    tabButtons.forEach(btn => {
      btn.addEventListener("click", function () {

        // Remove active
        tabButtons.forEach(b => b.classList.remove("active"));
        tabContents.forEach(c => c.style.display = "none");

        // Add active
        this.classList.add("active");
        const target = this.dataset.target;
        document.getElementById(target).style.display = "block";
      });
    });
  }


  /* ===============================
     5. SCROLL TO TOP BUTTON
  =============================== */
  const scrollBtn = document.getElementById("scrollTop");

  if (scrollBtn) {
    window.addEventListener("scroll", () => {
      scrollBtn.style.display = window.scrollY > 300 ? "block" : "none";
    });

    scrollBtn.addEventListener("click", () => {
      window.scrollTo({ top: 0, behavior: "smooth" });
    });
  }

});
document.addEventListener("DOMContentLoaded", function () {

  /* ============ 1. FORM VALIDATION ============ */
  const contactForm = document.querySelector("#contactForm");
  const nameInput = document.querySelector("#name");
  const emailInput = document.querySelector("#email");
  const messageInput = document.querySelector("#message");

  contactForm.addEventListener("submit", function (e) {
    e.preventDefault();
    
    let isValid = true;

    // Name validation
    if (nameInput.value.trim() === "") {
      isValid = false;
      nameInput.classList.add("is-invalid");
    } else {
      nameInput.classList.remove("is-invalid");
    }

    // Email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailPattern.test(emailInput.value.trim())) {
      isValid = false;
      emailInput.classList.add("is-invalid");
    } else {
      emailInput.classList.remove("is-invalid");
    }

    // Message validation
    if (messageInput.value.trim() === "") {
      isValid = false;
      messageInput.classList.add("is-invalid");
    } else {
      messageInput.classList.remove("is-invalid");
    }

    if (isValid) {
      // Simulate form submission (e.g., send data to server)
      alert("Form submitted successfully!");
      contactForm.reset();
    } else {
      alert("Please fill in all required fields correctly.");
    }
  });


  /* ============ 2. REMOVE INVALID CLASS ON INPUT ============ */
  [nameInput, emailInput, messageInput].forEach(input => {
    input.addEventListener("input", function () {
      if (input.classList.contains("is-invalid")) {
        input.classList.remove("is-invalid");
      }
    });
  });

});
document.addEventListener("DOMContentLoaded", function () {
  const newsletterForm = document.getElementById("footerNewsletterForm");

  newsletterForm.addEventListener("submit", function (e) {
    e.preventDefault();
    const email = document.getElementById("footerEmail").value;
    
    // Basic email validation
    const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (emailPattern.test(email)) {
      // Simulate successful subscription
      alert("Thank you for subscribing!");
      newsletterForm.reset();
    } else {
      alert("Please enter a valid email address.");
    }
  });
});
