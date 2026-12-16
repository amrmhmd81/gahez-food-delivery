const orderForm = document.getElementById("order-form");
const mealSelect = document.getElementById("mealSelect");
const addQtyInput = document.getElementById("addQty");
const addToCartBtn = document.getElementById("add-to-cart-btn");
const cartItemsEl = document.getElementById("cart-items");
const totalDisplay = document.getElementById("total-display");
const ordersList = document.getElementById("orders-list");
const orderStatus = document.getElementById("order-status");
const phoneInput = document.getElementById("phone");
const phoneError = document.getElementById("phone-error");

// Egyptian mobile number: 11 digits starting with 010, 011, 012, or 015
const EGYPT_PHONE_REGEX = /^01[0125]\d{8}$/;

let mealsData = [];

function showOrderStatus(text, type = "success") {
  orderStatus.textContent = text;
  orderStatus.className = `status-msg ${type}`;
}

function validatePhoneInput() {
  const value = phoneInput.value.trim();
  const isValid = EGYPT_PHONE_REGEX.test(value);
  phoneError.classList.toggle("show", value.length > 0 && !isValid);
  return isValid;
}

function renderCart() {
  const cart = getCart();
  updateCartBadge();

  if (cart.length === 0) {
    cartItemsEl.innerHTML =
      '<div class="cart-empty">Your cart is empty. Pick a meal above or from the Menu!</div>';
    totalDisplay.textContent = "0 EGP";
    return;
  }

  let total = 0;
  cartItemsEl.innerHTML = cart
    .map((item, idx) => {
      const subtotal = item.price * item.quantity;
      total += subtotal;
      return `
        <div class="cart-row">
          <div class="cart-row-info">
            <strong>${item.mealName}</strong>
            <span>${item.price} EGP each &middot; Subtotal: ${subtotal} EGP</span>
          </div>
          <div class="cart-controls">
            <button class="qty-btn" type="button" onclick="changeCartQty(${idx}, -1)">-</button>
            <span class="qty-val">${item.quantity}</span>
            <button class="qty-btn" type="button" onclick="changeCartQty(${idx}, 1)">+</button>
            <button class="qty-btn remove-btn" type="button" onclick="removeCartItem(${idx})" aria-label="Remove">&times;</button>
          </div>
        </div>
      `;
    })
    .join("");

  totalDisplay.textContent = `${total} EGP`;
}

window.changeCartQty = function (index, delta) {
  const cart = getCart();
  if (!cart[index]) return;
  cart[index].quantity += delta;
  if (cart[index].quantity <= 0) {
    cart.splice(index, 1);
  }
  saveCart(cart);
  renderCart();
};

window.removeCartItem = function (index) {
  const cart = getCart();
  cart.splice(index, 1);
  saveCart(cart);
  renderCart();
};

async function loadMealsDropdown() {
  try {
    const response = await fetch(`${API_URL}/meals`);
    mealsData = await response.json();

    if (!Array.isArray(mealsData) || mealsData.length === 0) {
      mealSelect.innerHTML = '<option value="">No meals available</option>';
      return;
    }

    mealSelect.innerHTML = mealsData
      .map((m) => `<option value="${m.name}">${m.name} — ${m.price} EGP</option>`)
      .join("");
  } catch (err) {
    mealSelect.innerHTML = '<option value="">Failed to load meals</option>';
  }
}

addToCartBtn.addEventListener("click", () => {
  const selectedMeal = mealsData.find((m) => m.name === mealSelect.value);
  const qty = Math.max(1, Number(addQtyInput.value) || 1);
  if (!selectedMeal) return;

  addToCart(selectedMeal.name, selectedMeal.price, qty);
  addQtyInput.value = 1;
  renderCart();
  showOrderStatus(`Added ${qty} × ${selectedMeal.name} to your cart.`, "success");
});

phoneInput.addEventListener("input", () => {
  // Keep digits only
  phoneInput.value = phoneInput.value.replace(/\D/g, "").slice(0, 11);
  validatePhoneInput();
});

async function loadOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    const orders = await response.json();

    if (!Array.isArray(orders) || orders.length === 0) {
      ordersList.innerHTML = "<p>No orders placed yet. Be the first to order!</p>";
      return;
    }

    ordersList.innerHTML = orders
      .map((order) => {
        const itemsHtml = Array.isArray(order.items)
          ? order.items
              .map(
                (i) =>
                  `<li><span>${i.mealName} &times; ${i.quantity}</span><span>${
                    i.price * i.quantity
                  } EGP</span></li>`
              )
              .join("")
          : `<li><span>${order.mealName} &times; ${order.quantity}</span><span>${order.totalPrice} EGP</span></li>`;

        return `
          <article class="order-card">
            <div class="order-top">
              <h3>${order.customerName}</h3>
              <span class="order-total">${order.totalPrice} EGP</span>
            </div>
            <ul class="order-items-list">${itemsHtml}</ul>
            <p class="order-detail"><strong>Phone:</strong> ${order.phone}</p>
            <p class="order-detail"><strong>Address:</strong> ${order.address}</p>
            ${order.notes ? `<p class="order-detail"><strong>Notes:</strong> ${order.notes}</p>` : ""}
          </article>
        `;
      })
      .join("");
  } catch (err) {
    ordersList.innerHTML =
      "<p>Could not load orders. Make sure the backend server is running.</p>";
  }
}

orderForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const cart = getCart();
  if (cart.length === 0) {
    showOrderStatus("Your cart is empty. Please add at least one meal first.", "error");
    return;
  }

  const customerName = document.getElementById("customerName").value.trim();
  const phone = phoneInput.value.trim();
  const address = document.getElementById("address").value.trim();
  const notes = document.getElementById("notes").value.trim();

  if (!customerName || !address) {
    showOrderStatus("Please enter your name and delivery address.", "error");
    return;
  }

  if (!EGYPT_PHONE_REGEX.test(phone)) {
    phoneError.classList.add("show");
    showOrderStatus(
      "Invalid phone number. Use an 11-digit Egyptian number starting with 010, 011, 012, or 015.",
      "error"
    );
    phoneInput.focus();
    return;
  }

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        customerName,
        phone,
        address,
        items: cart,
        notes,
      }),
    });

    const data = await response.json();

    if (!response.ok) {
      showOrderStatus(data.message || "Could not place order.", "error");
      return;
    }

    showOrderStatus(
      `Order confirmed for ${data.customerName}! ${data.items.length} meal(s) — Total: ${data.totalPrice} EGP`,
      "success"
    );
    saveCart([]);
    renderCart();
    orderForm.reset();
    phoneError.classList.remove("show");
    loadOrders();
  } catch (err) {
    showOrderStatus("Server error while placing order.", "error");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  renderCart();
  loadMealsDropdown();
  loadOrders();
});
