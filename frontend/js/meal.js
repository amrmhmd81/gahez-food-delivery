const container = document.getElementById("meal-details");

async function loadMealDetails() {
  const params = new URLSearchParams(window.location.search);
  const mealId = params.get("id");

  if (!mealId) {
    container.innerHTML =
      '<div class="panel"><p>No meal selected. Please pick a meal from the <a href="meals.html" style="text-decoration:underline;">Menu</a>.</p></div>';
    return;
  }

  try {
    const response = await fetch(`${API_URL}/meals/${mealId}`);
    const data = await response.json();

    if (!response.ok) {
      container.innerHTML = `<div class="panel"><p>${data.message || "Meal not found."}</p></div>`;
      return;
    }

    document.title = `${data.name} — Gahez`;

    container.innerHTML = `
      <section class="details-card">
        <img src="${data.image}" alt="${data.name}" />
        <div class="details-info">
          <span class="eyebrow">${data.category}</span>
          <h1>${data.name}</h1>
          <div class="details-badges">
            <span>Kitchen: ${data.restaurant}</span>
            <span>Prep Time: ${data.prepTime}</span>
            <span>Rating: &#9733; ${data.rating} / 5</span>
          </div>
          <p class="details-desc">${data.description}</p>
          <div class="details-price">${data.price} EGP</div>
          <div class="form-actions">
            <button id="detail-add-btn" class="btn btn-primary" type="button">Add to Cart</button>
            <a href="orders.html" class="btn btn-outline">Go to Cart</a>
          </div>
        </div>
      </section>
    `;

    const addBtn = document.getElementById("detail-add-btn");
    addBtn.addEventListener("click", () => {
      addToCart(data.name, data.price, 1);
      addBtn.textContent = "Added to Cart ✓";
      setTimeout(() => {
        addBtn.textContent = "Add to Cart";
      }, 1000);
    });
  } catch (err) {
    container.innerHTML =
      '<div class="panel"><p>Could not load meal details. Make sure the backend server is running.</p></div>';
  }
}

document.addEventListener("DOMContentLoaded", loadMealDetails);
