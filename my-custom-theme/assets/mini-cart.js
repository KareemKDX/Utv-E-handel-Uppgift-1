document.addEventListener("DOMContentLoaded", () => {
  const cartToggle = document.querySelector(".mini-cart-toggle");
  const miniCartItems = document.querySelector(".mini-cart-items");

  if (!cartToggle || !miniCartItems) return;

  cartToggle.addEventListener("click", () => {
    const isOpen = !miniCartItems.hidden;

    miniCartItems.hidden = isOpen;
    cartToggle.setAttribute("aria-expanded", !isOpen);
  });
});
