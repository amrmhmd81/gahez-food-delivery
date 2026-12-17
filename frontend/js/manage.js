const mealForm = document.getElementById("meal-form");
const formTitle = document.getElementById("form-title");
const submitBtn = document.getElementById("submit-btn");
const cancelBtn = document.getElementById("cancel-btn");
const statusMsg = document.getElementById("status-msg");
const tableBody = document.getElementById("meals-table-body");

let allMeals = [];

function showMessage(text, type = "success") {
  statusMsg.textContent = text;
  statusMsg.className = `status-msg ${type}`;
}

function resetForm() {
  mealForm.reset();
  document.getElementById("meal-id").value = "";
  formTitle.textContent = "Add a New Meal";
  submitBtn.textContent = "Add Meal";
  cancelBtn.style.display = "none";
}

async function loadMealsTable() {
  try {
    const response = await fetch(`${API_URL}/meals`);
    allMeals = await response.json();

    if (!Array.isArray(allMeals) || allMeals.length === 0) {
      tableBody.innerHTML = '<tr><td colspan="6">No meals yet. Add one above!</td></tr>';
      return;
    }

    tableBody.innerHTML = allMeals
      .map(
        (meal) => `
        <tr>
          <td><img class="table-thumb" src="${meal.image}" alt="${meal.name}" /></td>
          <td><strong>${meal.name}</strong></td>
          <td>${meal.category}</td>
          <td>${meal.restaurant}</td>
          <td>${meal.price} EGP</td>
          <td>
            <div class="row-actions">
              <button class="btn btn-outline btn-sm" onclick="startEdit('${meal._id}')" type="button">Edit</button>
              <button class="btn btn-danger btn-sm" onclick="deleteMeal('${meal._id}')" type="button">Delete</button>
            </div>
          </td>
        </tr>
      `
      )
      .join("");
  } catch (err) {
    tableBody.innerHTML =
      '<tr><td colspan="6">Could not connect to backend API. Make sure the server is running.</td></tr>';
    showMessage("Could not connect to backend API.", "error");
  }
}

window.startEdit = function (id) {
  const meal = allMeals.find((m) => m._id === id);
  if (!meal) return;

  document.getElementById("meal-id").value = meal._id;
  document.getElementById("name").value = meal.name;
  document.getElementById("category").value = meal.category;
  document.getElementById("price").value = meal.price;
  document.getElementById("restaurant").value = meal.restaurant;
  document.getElementById("prepTime").value = meal.prepTime;
  document.getElementById("image").value = meal.image;
  document.getElementById("description").value = meal.description;
  document.getElementById("featured").checked = Boolean(meal.featured);

  formTitle.textContent = `Edit Meal: ${meal.name}`;
  submitBtn.textContent = "Save Changes";
  cancelBtn.style.display = "inline-flex";
  window.scrollTo({ top: 0, behavior: "smooth" });
};

window.deleteMeal = async function (id) {
  const confirmed = confirm("Are you sure you want to delete this meal?");
  if (!confirmed) return;

  try {
    const response = await fetch(`${API_URL}/meals/${id}`, { method: "DELETE" });
    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Failed to delete meal.", "error");
      return;
    }

    showMessage("Meal deleted successfully.", "success");
    loadMealsTable();
  } catch (err) {
    showMessage("Error deleting meal.", "error");
  }
};

mealForm.addEventListener("submit", async (e) => {
  e.preventDefault();

  const id = document.getElementById("meal-id").value;
  const payload = {
    name: document.getElementById("name").value.trim(),
    category: document.getElementById("category").value,
    price: Number(document.getElementById("price").value),
    restaurant: document.getElementById("restaurant").value.trim(),
    prepTime: document.getElementById("prepTime").value.trim(),
    image: document.getElementById("image").value,
    description: document.getElementById("description").value.trim(),
    featured: document.getElementById("featured").checked,
  };

  try {
    const url = id ? `${API_URL}/meals/${id}` : `${API_URL}/meals`;
    const method = id ? "PUT" : "POST";

    const response = await fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
    });

    const data = await response.json();

    if (!response.ok) {
      showMessage(data.message || "Could not save meal.", "error");
      return;
    }

    showMessage(id ? "Meal updated successfully!" : "Meal added successfully!", "success");
    resetForm();
    loadMealsTable();
  } catch (err) {
    showMessage("Server error while saving meal.", "error");
  }
});

cancelBtn.addEventListener("click", resetForm);
document.addEventListener("DOMContentLoaded", loadMealsTable);
