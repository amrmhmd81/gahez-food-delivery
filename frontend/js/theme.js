// Shared API base URL (works both via http://localhost:5000 and VS Code Live Server)
const API_URL =
  window.location.port === "5000" ? "/api" : "http://localhost:5000/api";

// Shared Cart helpers (saved in localStorage across pages)
function getCart() {
  try {
    return JSON.parse(localStorage.getItem("gahez-cart")) || [];
  } catch (err) {
    return [];
  }
}

function saveCart(cart) {
  localStorage.setItem("gahez-cart", JSON.stringify(cart));
  updateCartBadge();
}

function addToCart(mealName, price, quantity = 1) {
  const cart = getCart();
  const existing = cart.find((item) => item.mealName === mealName);
  if (existing) {
    existing.quantity += Number(quantity);
  } else {
    cart.push({ mealName, price: Number(price), quantity: Number(quantity) });
  }
  saveCart(cart);
}

function updateCartBadge() {
  const badge = document.getElementById("cart-count");
  if (!badge) return;
  const totalItems = getCart().reduce((sum, item) => sum + item.quantity, 0);
  badge.textContent = totalItems > 0 ? `(${totalItems})` : "";
}

// Shared Light / Dark theme toggle
(function initTheme() {
  const params = new URLSearchParams(window.location.search);
  const urlTheme = params.get("theme");

  if (urlTheme === "dark" || urlTheme === "light") {
    localStorage.setItem("gahez-theme", urlTheme);
  }

  const savedTheme = localStorage.getItem("gahez-theme") || "light";
  applyTheme(savedTheme);

  window.addEventListener("DOMContentLoaded", () => {
    updateCartBadge();

    const toggleBtn = document.getElementById("theme-toggle");
    if (!toggleBtn) return;

    updateToggleText(toggleBtn, savedTheme);

    toggleBtn.addEventListener("click", () => {
      const current = document.documentElement.getAttribute("data-theme") || "light";
      const next = current === "dark" ? "light" : "dark";
      localStorage.setItem("gahez-theme", next);
      applyTheme(next);
      updateToggleText(toggleBtn, next);
    });
  });

  function applyTheme(theme) {
    document.documentElement.setAttribute("data-theme", theme);
  }

  function updateToggleText(btn, theme) {
    btn.textContent = theme === "dark" ? "Light Mode" : "Dark Mode";
  }
})();
