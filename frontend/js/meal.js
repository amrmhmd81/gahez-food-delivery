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
            <a href="orders.html?meal=${encodeURIComponent(data.name)}" class="btn btn-primary">Order This Meal</a>
            <a href="manage.html" class="btn btn-outline">Edit in Manage</a>
          </div>
        </div>
      </section>
    `;
  } catch (err) {
    container.innerHTML =
      '<div class="panel"><p>Could not load meal details. Make sure the backend server is running.</p></div>';
  }
}

document.addEventListener("DOMContentLoaded", loadMealDetails);
