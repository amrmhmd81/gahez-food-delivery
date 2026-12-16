const mealsGrid = document.getElementById("meals-grid");
const filterButtons = document.querySelectorAll(".filter-btn");

let currentMeals = [];

window.handleAddFromMenu = function (index, btn) {
  const meal = currentMeals[index];
  if (!meal) return;

  addToCart(meal.name, meal.price, 1);
  btn.textContent = "Added ✓";
  setTimeout(() => {
    btn.textContent = "Add to Cart";
  }, 900);
};

async function loadMeals(category = "All") {
  mealsGrid.innerHTML = "<p>Loading meals...</p>";

  try {
    const url =
      category === "All"
        ? `${API_URL}/meals`
        : `${API_URL}/meals?category=${encodeURIComponent(category)}`;

    const response = await fetch(url);
    currentMeals = await response.json();

    if (!Array.isArray(currentMeals) || currentMeals.length === 0) {
      mealsGrid.innerHTML = "<p>No meals found in this category.</p>";
      return;
    }

    mealsGrid.innerHTML = currentMeals
      .map(
        (meal, index) => `
        <article class="meal-card">
          <img src="${meal.image}" alt="${meal.name}" />
          <div class="meal-card-body">
            <div class="meal-meta-row">
              <span class="category-tag">${meal.category}</span>
              <span>&#9733; ${meal.rating} &middot; ${meal.prepTime}</span>
            </div>
            <h3>${meal.name}</h3>
            <p class="meal-restaurant">${meal.restaurant}</p>
            <div class="meal-price">${meal.price} EGP</div>
            <div class="card-actions">
              <a href="meal.html?id=${meal._id}" class="btn btn-outline btn-sm">Details</a>
              <button class="btn btn-primary btn-sm" type="button" onclick="handleAddFromMenu(${index}, this)">
                Add to Cart
              </button>
            </div>
          </div>
        </article>
      `
      )
      .join("");
  } catch (err) {
    mealsGrid.innerHTML =
      "<p>Could not load meals. Make sure the backend server is running.</p>";
  }
}

filterButtons.forEach((btn) => {
  btn.addEventListener("click", () => {
    filterButtons.forEach((b) => b.classList.remove("active"));
    btn.classList.add("active");
    loadMeals(btn.dataset.category);
  });
});

document.addEventListener("DOMContentLoaded", () => loadMeals("All"));
