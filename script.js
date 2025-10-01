
      // Hamburger Menu Toggle
      const hamburger = document.getElementById("hamburger");
      const navLinks = document.getElementById("navLinks");

      hamburger.addEventListener("click", () => {
        navLinks.classList.toggle("active");
      });

      // Close menu when clicking on a link
      document.querySelectorAll(".nav-links a").forEach((link) => {
        link.addEventListener("click", () => {
          navLinks.classList.remove("active");
        });
      });

      // Carousel Functionality
      const track = document.getElementById("carouselTrack");
      const prevBtn = document.getElementById("prevBtn");
      const nextBtn = document.getElementById("nextBtn");
      const indicatorsContainer = document.getElementById("indicators");
      const cards = document.querySelectorAll(".project-card");

      let currentIndex = 0;
      const totalCards = cards.length;

      // Create indicators
      for (let i = 0; i < totalCards; i++) {
        const indicator = document.createElement("div");
        indicator.classList.add("indicator");
        if (i === 0) indicator.classList.add("active");
        indicator.addEventListener("click", () => goToSlide(i));
        indicatorsContainer.appendChild(indicator);
      }

      const indicators = document.querySelectorAll(".indicator");

      function updateCarousel() {
        track.style.transform = `translateX(-${currentIndex * 100}%)`;
        indicators.forEach((indicator, index) => {
          indicator.classList.toggle("active", index === currentIndex);
        });
      }

      function goToSlide(index) {
        currentIndex = index;
        updateCarousel();
      }

      nextBtn.addEventListener("click", () => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
      });

      prevBtn.addEventListener("click", () => {
        currentIndex = (currentIndex - 1 + totalCards) % totalCards;
        updateCarousel();
      });

      // Auto-play carousel
      setInterval(() => {
        currentIndex = (currentIndex + 1) % totalCards;
        updateCarousel();
      }, 5000);

      // Form Submission
      document.getElementById("contactForm").addEventListener("submit", (e) => {
        e.preventDefault();
        alert("Thank you for your message! I will get back to you soon.");
        e.target.reset();
      });

      // Smooth scroll with offset for fixed navbar
      document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener("click", function (e) {
          e.preventDefault();
          const target = document.querySelector(this.getAttribute("href"));
          const offset = 80;
          const targetPosition = target.offsetTop - offset;
          window.scrollTo({
            top: targetPosition,
            behavior: "smooth",
          });
        });
      });

      // Add scroll animations
      const observerOptions = {
        threshold: 0.1,
        rootMargin: "0px 0px -100px 0px",
      };

      const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.style.opacity = "1";
            entry.target.style.transform = "translateY(0)";
          }
        });
      }, observerOptions);

      document
        .querySelectorAll(".skill-category, .project-card, .contact-form")
        .forEach((el) => {
          el.style.opacity = "0";
          el.style.transform = "translateY(50px)";
          el.style.transition = "all 0.6s ease-out";
          observer.observe(el);
        });