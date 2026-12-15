// Load 4 Featured Meals from the backend API for Section 3
async function loadFeaturedMeals() {
  const grid = document.getElementById("featured-grid");
  if (!grid) return;

  try {
    let response = await fetch(`${API_URL}/meals?featured=true`);
    let meals = await response.json();

    // If fewer than 4 meals are marked featured, fall back to all meals
    if (!Array.isArray(meals) || meals.length < 4) {
      response = await fetch(`${API_URL}/meals`);
      meals = await response.json();
    }

    const topFour = meals.slice(0, 4);

    if (topFour.length === 0) {
      grid.innerHTML =
        '<div class="loading-note">No meals found. Run npm run seed in backend.</div>';
      return;
    }

    grid.innerHTML = topFour
      .map(
        (meal) => `
        <a href="meal.html?id=${meal._id}" class="feature-card">
          <img src="${meal.image}" alt="${meal.name}" />
          <span class="feature-card-title">${meal.name}</span>
        </a>
      `
      )
      .join("");
  } catch (err) {
    grid.innerHTML =
      '<div class="loading-note">Could not connect to API. Start the backend server first.</div>';
  }
}

// FAQ Accordion toggle
function setupFaq() {
  const faqItems = document.querySelectorAll(".faq-item");
  faqItems.forEach((item) => {
    const btn = item.querySelector(".faq-question");
    btn.addEventListener("click", () => {
      const wasOpen = item.classList.contains("open");
      faqItems.forEach((el) => el.classList.remove("open"));
      if (!wasOpen) {
        item.classList.add("open");
      }
    });
  });
}

// Simple Testimonials Slider
function setupTestimonials() {
  const reviews = [
    {
      name: "Karim",
      meta: "Local Guide",
      count: "27 reviews",
      time: "6 months ago",
      avatar: "images/avatar-1.jpg",
      quote:
        "The delivery was super fast. The food arrived piping hot, and the burger tasted freshly seared right off the grill.",
    },
    {
      name: "Tarek",
      meta: "Local Guide",
      count: "27 reviews",
      time: "6 months ago",
      avatar: "images/avatar-2.jpg",
      quote:
        "The attention to packaging and the rich flavor of the wood-fired pizza made our family dinner unforgettable.",
    },
    {
      name: "Youssef",
      meta: "Local Guide",
      count: "19 reviews",
      time: "3 months ago",
      avatar: "images/avatar-1.jpg",
      quote:
        "Ordering from Gahez is effortless. The charcoal mixed grill arrived in 25 minutes with every side neatly packed.",
    },
    {
      name: "Omar",
      meta: "Local Guide",
      count: "34 reviews",
      time: "1 month ago",
      avatar: "images/avatar-2.jpg",
      quote:
        "Hands down the most reliable food delivery app in Alexandria. Great portions, fair prices, and friendly riders.",
    },
  ];

  let startIndex = 0;
  const grid = document.getElementById("testimonials-grid");
  const dots = document.querySelectorAll(".dot");
  const prevBtn = document.getElementById("prev-review");
  const nextBtn = document.getElementById("next-review");

  const googleSvg = `
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <path fill="#EA4335" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"/>
      <path fill="#4285F4" d="M23.49 12.27c0-.79-.07-1.54-.19-2.27H12v4.51h6.47c-.29 1.48-1.14 2.73-2.4 3.58l3.7 2.87c2.16-1.99 3.72-4.93 3.72-8.69z"/>
      <path fill="#FBBC05" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l3.66-2.84z"/>
      <path fill="#34A853" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.7-2.87c-.98.66-2.23 1.06-3.58 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"/>
    </svg>
  `;

  function renderReviews() {
    const first = reviews[startIndex % reviews.length];
    const second = reviews[(startIndex + 1) % reviews.length];

    grid.innerHTML = [first, second]
      .map(
        (r) => `
        <article class="testimonial-card">
          <div class="google-badge">${googleSvg}</div>
          <div class="testimonial-top">
            <img class="testimonial-avatar" src="${r.avatar}" alt="${r.name}" />
            <div>
              <div class="testimonial-name">${r.name}</div>
              <div class="testimonial-meta">${r.meta} <strong>${r.count}</strong></div>
              <div class="testimonial-stars">
                <span class="stars">&#9733;&#9733;&#9733;&#9733;&#9733;</span>
                <span class="review-time">${r.time}</span>
              </div>
            </div>
          </div>
          <p class="testimonial-quote">${r.quote}</p>
        </article>
      `
      )
      .join("");

    dots.forEach((dot, i) => {
      dot.classList.toggle("active", i === startIndex % dots.length);
    });
  }

  prevBtn.addEventListener("click", () => {
    startIndex = (startIndex - 1 + reviews.length) % reviews.length;
    renderReviews();
  });

  nextBtn.addEventListener("click", () => {
    startIndex = (startIndex + 1) % reviews.length;
    renderReviews();
  });

  dots.forEach((dot, i) => {
    dot.addEventListener("click", () => {
      startIndex = i;
      renderReviews();
    });
  });

  renderReviews();
}

document.addEventListener("DOMContentLoaded", () => {
  loadFeaturedMeals();
  setupFaq();
  setupTestimonials();
});
