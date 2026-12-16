document.addEventListener("DOMContentLoaded", () => {
  // Set current year in the footer
  const yearSpan = document.getElementById("currentYear");
  if (yearSpan) {
    yearSpan.textContent = new Date().getFullYear();
  }

  // Close mobile navigation menu automatically when link is clicked
  const navbarCollapse = document.getElementById("mainNavbar");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");

  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Highlight active nav link based on scroll position
  const sections = document.querySelectorAll("header[id], section[id]");
  window.addEventListener("scroll", () => {
    let currentId = "home";
    const scrollPosition = window.scrollY + 140;

    sections.forEach((section) => {
      if (scrollPosition >= section.offsetTop) {
        currentId = section.getAttribute("id");
      }
    });

    navLinks.forEach((link) => {
      link.classList.remove("active");
      if (link.getAttribute("href") === `#${currentId}`) {
        link.classList.add("active");
      }
    });
  });

  // Pre-select room type in the booking form when clicking "Book" button
  const bookButtons = document.querySelectorAll(".select-room-btn");
  const roomSelect = document.getElementById("roomType");
  bookButtons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const chosenRoom = btn.getAttribute("data-room");
      if (roomSelect && chosenRoom) {
        roomSelect.value = chosenRoom;
      }
    });
  });

  // Bootstrap 5 custom form validation & success alert
  const bookingForm = document.getElementById("bookingForm");
  const successAlert = document.getElementById("bookingSuccessAlert");

  if (bookingForm) {
    bookingForm.addEventListener("submit", (event) => {
      event.preventDefault();
      event.stopPropagation();

      if (bookingForm.checkValidity()) {
        successAlert.classList.remove("d-none");
        bookingForm.reset();
        bookingForm.classList.remove("was-validated");
        successAlert.scrollIntoView({ behavior: "smooth", block: "center" });
      } else {
        successAlert.classList.add("d-none");
        bookingForm.classList.add("was-validated");
      }
    });
  }
});
