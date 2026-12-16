# Gahez (جاهز) — Food Delivery Web Application

**Gahez (جاهز)** is a full-stack food delivery web application built for the Web Programming course (Fall 2026 — Faculty of Computers and Data Science, Alexandria University). Users can explore featured meals on a Figma-matched landing page (Light & Dark themes), browse and filter the full menu by category, view individual meal details, place delivery orders saved to MongoDB, and manage menu items with full CRUD operations.

---

## Team Members

| Full Name | Student ID | Main Contribution |
| --- | --- | --- |
| عمرو محمد شحاتة محمد صالح | `2406246457` | Landing page exact Figma design implementation (`index.html`, `landing.css`, Light & Dark themes) and project integration |
| يوسف ايهاب محروس محمد علي | `2406244085` | Express.js REST API (`server.js`), route handlers, request validation, and HTTP status error handling |
| عمر محمد انور محمد علي | `2406249330` | MongoDB & Mongoose schemas (`Meal.js`, `Order.js`), database seeding (`data.js`, `seed.js`), and Menu & Details pages (`meals.html`, `meal.html`) |
| محمد جمال محمد عبد الكريم | `2406247874` | Manage Menu CRUD dashboard (`manage.html`, `manage.js`) for adding, editing, and deleting meals via `fetch()` |
| اياد احمد كمال رجب دسوقي | `2406246025` | Delivery Orders page (`orders.html`, `orders.js`), shared styling & Light/Dark theme switcher (`app.css`, `theme.js`), testing, and README |

---

## Tech Stack

- **Front-End:** HTML5, CSS3 (Flexbox, Grid, CSS Variables for Light/Dark themes), Vanilla JavaScript (`fetch()` API)
- **Back-End:** Node.js, Express.js, CORS, dotenv
- **Database:** MongoDB with Mongoose ODM

---

## Project Structure

```text
gahez/
├── backend/
│   ├── models/
│   │   ├── Meal.js          # Main collection (Meals)
│   │   └── Order.js         # Second collection (Customer Orders)
│   ├── data.js              # 12 realistic seed meals
│   ├── seed.js              # Seeds MongoDB with initial meals & sample orders
│   ├── server.js            # Express server, API routes & static frontend serving
│   ├── .env.example         # Example environment variables
│   └── package.json
├── frontend/
│   ├── index.html           # Landing Page (Exact 1280x4888 Figma Light & Dark)
│   ├── meals.html           # Menu Listing & Category Filtering
│   ├── meal.html            # Single Meal Details Page
│   ├── manage.html          # Manage Menu (Add / Edit / Delete CRUD)
│   ├── orders.html          # Place Delivery Order & View Orders
│   ├── css/
│   │   ├── landing.css
│   │   └── app.css
│   ├── js/
│   │   ├── theme.js
│   │   ├── landing.js
│   │   ├── meals.js
│   │   ├── meal.js
│   │   ├── manage.js
│   │   └── orders.js
│   └── images/
├── screenshots/
├── .gitignore
└── README.md
```

---

## How to Run

### 1. Prerequisites
- Install **Node.js** (v18 or higher): https://nodejs.org/
- Install **MongoDB Community Server** locally (https://www.mongodb.com/try/download/community) **or** create a free **MongoDB Atlas** cluster.

### 2. Environment Variables (Optional for Localhost)
Inside `backend/`, copy `.env.example` to `.env` (or edit it if you use MongoDB Atlas):

```env
PORT=5000
MONGO_URI=mongodb://127.0.0.1:27017/gahez
```

> If you don't create a `.env` file, the server automatically defaults to `PORT=5000` and `MONGO_URI=mongodb://127.0.0.1:27017/gahez`.

### 3. Install, Seed, and Start
Open a terminal inside the `backend/` folder and run:

```bash
cd backend
npm install
npm run seed
npm run dev
```

### 4. Open the Application
Open your browser and visit:
- **Landing Page (Light Mode):** `http://localhost:5000/index.html`
- **Landing Page (Dark Mode):** Click the **Dark Mode** button (bottom-right) or visit `http://localhost:5000/index.html?theme=dark`
- **Menu Page:** `http://localhost:5000/meals.html`
- **Manage Menu (CRUD):** `http://localhost:5000/manage.html`
- **Place & View Orders:** `http://localhost:5000/orders.html`

---

## API Routes

### Meals (Main Collection)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/meals` | Get all meals. Supports filters: `?category=Burgers` and `?featured=true` |
| `GET` | `/api/meals/:id` | Get a single meal by MongoDB ID (`400` invalid ID, `404` not found) |
| `POST` | `/api/meals` | Create a new meal (`201` created, `400` missing/invalid fields) |
| `PUT` | `/api/meals/:id` | Update an existing meal by ID (`400` invalid ID/data, `404` not found) |
| `DELETE` | `/api/meals/:id` | Delete a meal by ID (`400` invalid ID, `404` not found) |

### Orders (Second Collection)

| Method | Endpoint | Description |
| --- | --- | --- |
| `GET` | `/api/orders` | Get all customer delivery orders (newest first) |
| `POST` | `/api/orders` | Create a new multi-item cart order with Egyptian mobile validation (`010/011/012/015`, 11 digits) (`201` created, `400` invalid phone / empty cart / missing fields) |

---

## Screenshots

### Landing Page — Light Theme (Figma 1280×4888)
![Landing Page Light](screenshots/landing-light.png)

### Landing Page — Dark Theme (Figma 1280×4888)
![Landing Page Dark](screenshots/landing-dark.png)

### Menu Listing & Filtering
![Menu Page](screenshots/meals.png)

### Single Meal Details
![Meal Details Page](screenshots/meal-details.png)

### Manage Menu (Add / Edit / Delete)
![Manage Page](screenshots/manage.png)

### Cart &amp; Delivery Orders (Multi-Item Cart + Egyptian Phone Validation)
![Orders Page](screenshots/orders.png)
