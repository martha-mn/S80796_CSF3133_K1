document.addEventListener("DOMContentLoaded", () => {
  const cart = [];
  const cartBadge = document.getElementById("cartBadge");
  const cartItemsList = document.getElementById("cartItemsList");
  const cartTotalSpan = document.getElementById("cartTotal");
  const clearCartBtn = document.getElementById("clearCartBtn");
  const toastEl = document.getElementById("cartToast");
  const toastBody = document.getElementById("cartToastBody");
  const cartToast = toastEl ? new bootstrap.Toast(toastEl) : null;

  // Update navbar badge count, modal list, and total price
  function renderCart() {
    cartBadge.textContent = cart.length;
    cartItemsList.innerHTML = "";

    if (cart.length === 0) {
      cartItemsList.innerHTML =
        '<li class="list-group-item text-muted text-center">Your cart is currently empty.</li>';
      cartTotalSpan.textContent = "0.00";
      return;
    }

    let total = 0;
    cart.forEach((item, index) => {
      total += item.price;
      const li = document.createElement("li");
      li.className = "list-group-item d-flex justify-content-between align-items-center";
      li.innerHTML = `
        <span>${index + 1}. ${item.name}</span>
        <span class="fw-semibold">RM ${item.price.toFixed(2)}</span>
      `;
      cartItemsList.appendChild(li);
    });

    cartTotalSpan.textContent = total.toFixed(2);
  }

  // Handle "Add to Cart" clicks and show toast confirmation
  const addButtons = document.querySelectorAll(".add-to-cart-btn");
  addButtons.forEach((button) => {
    button.addEventListener("click", () => {
      const name = button.getAttribute("data-name");
      const price = parseFloat(button.getAttribute("data-price"));

      cart.push({ name, price });
      renderCart();

      if (toastBody && cartToast) {
        toastBody.textContent = `Added "${name}" (RM ${price.toFixed(2)}) to cart!`;
        cartToast.show();
      }
    });
  });

  // Clear cart button inside modal
  if (clearCartBtn) {
    clearCartBtn.addEventListener("click", () => {
      cart.length = 0;
      renderCart();
    });
  }

  // Close mobile navbar menu when a nav link is tapped
  const navbarCollapse = document.getElementById("menu");
  const navLinks = document.querySelectorAll(".navbar-nav .nav-link");
  navLinks.forEach((link) => {
    link.addEventListener("click", () => {
      if (navbarCollapse && navbarCollapse.classList.contains("show")) {
        const bsCollapse = bootstrap.Collapse.getOrCreateInstance(navbarCollapse);
        bsCollapse.hide();
      }
    });
  });

  // Contact form submission alert
  const contactForm = document.getElementById("contactForm");
  const contactSuccess = document.getElementById("contactSuccess");
  if (contactForm && contactSuccess) {
    contactForm.addEventListener("submit", (e) => {
      e.preventDefault();
      contactSuccess.classList.remove("d-none");
      contactForm.reset();
    });
  }
});
