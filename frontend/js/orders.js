const orderForm = document.getElementById("order-form");
const mealSelect = document.getElementById("mealSelect");
const quantityInput = document.getElementById("quantity");
const totalDisplay = document.getElementById("total-display");
const ordersList = document.getElementById("orders-list");
const orderStatus = document.getElementById("order-status");

let mealsData = [];

function showOrderStatus(text, type = "success") {
  orderStatus.textContent = text;
  orderStatus.className = `status-msg ${type}`;
}

function updateTotalPrice() {
  const selectedMeal = mealsData.find((m) => m.name === mealSelect.value);
  const qty = Number(quantityInput.value) || 1;
  const total = selectedMeal ? selectedMeal.price * qty : 0;
  totalDisplay.textContent = `${total} EGP`;
  return total;
}

async function loadMealsDropdown() {
  try {
    const response = await fetch(`${API_URL}/meals`);
    mealsData = await response.json();

    if (!Array.isArray(mealsData) || mealsData.length === 0) {
      mealSelect.innerHTML = '<option value="">No meals available</option>';
      return;
    }

    mealSelect.innerHTML = mealsData
      .map(
        (m) =>
          `<option value="${m.name}">${m.name} — ${m.price} EGP</option>`
      )
      .join("");

    // Pre-select meal if passed in URL (?meal=...)
    const params = new URLSearchParams(window.location.search);
    const presetMeal = params.get("meal");
    if (presetMeal && mealsData.some((m) => m.name === presetMeal)) {
      mealSelect.value = presetMeal;
    }

    updateTotalPrice();
  } catch (err) {
    mealSelect.innerHTML = '<option value="">Failed to load meals</option>';
  }
}

async function loadOrders() {
  try {
    const response = await fetch(`${API_URL}/orders`);
    const orders = await response.json();

    if (!Array.isArray(orders) || orders.length === 0) {
      ordersList.innerHTML = "<p>No orders placed yet. Be the first to order!</p>";
      return;
    }

    ordersList.innerHTML = orders
      .map(
        (order) => `
        <article class="order-card">
          <div class="order-top">
            <h3>${order.mealName} &times; ${order.quantity}</h3>
            <span class="order-total">${order.totalPrice} EGP</span>
          </div>
          <p class="order-detail"><strong>Customer:</strong> ${order.customerName} (${order.phone})</p>
          <p class="order-detail"><strong>Address:</strong> ${order.address}</p>
          ${order.notes ? `<p class="order-detail"><strong>Notes:</strong> ${order.notes}</p>` : ""}
        </article>
      `
      )
      .join("");
  } catch (err) {
    ordersList.innerHTML =
      "<p>Could not load orders. Make sure the backend server is running.</p>";
  }
}

mealSelect.addEventListener("change", updateTotalPrice);
quantityInput.addEventListener("input", updateTotalPrice);

orderForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const payload = {
    customerName: document.getElementById("customerName").value.trim(),
    phone: document.getElementById("phone").value.trim(),
    address: document.getElementById("address").value.trim(),
    mealName: mealSelect.value,
    quantity: Number(quantityInput.value),
    totalPrice: updateTotalPrice(),
    notes: document.getElementById("notes").value.trim(),
  };

  try {
    const response = await fetch(`${API_URL}/orders`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      showOrderStatus(data.message || "Could not place order.", "error");
      return;
    }

    showOrderStatus(
      `Order confirmed for ${data.customerName}! Total: ${data.totalPrice} EGP`,
      "success"
    );
    orderForm.reset();
    quantityInput.value = 1;
    updateTotalPrice();
    loadOrders();
  } catch (err) {
    showOrderStatus("Server error while placing order.", "error");
  }
});

document.addEventListener("DOMContentLoaded", () => {
  loadMealsDropdown();
  loadOrders();
});
