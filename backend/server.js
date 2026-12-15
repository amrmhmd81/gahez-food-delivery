require("dotenv").config();
const path = require("path");
const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");

const Meal = require("./models/Meal");
const Order = require("./models/Order");

const app = express();
const PORT = process.env.PORT || 5000;
const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gahez";

// Middleware
app.use(cors());
app.use(express.json());

// Serve frontend files directly so http://localhost:5000 opens the app
app.use(express.static(path.join(__dirname, "../frontend")));

// Helper to check valid MongoDB ObjectId
function isValidId(id) {
  return mongoose.Types.ObjectId.isValid(id);
}

// =====================================
// MEALS ROUTES (Main Collection)
// =====================================

// GET /api/meals - Get all meals (supports ?category= and ?featured=true)
app.get("/api/meals", async (req, res) => {
  try {
    const filter = {};

    if (req.query.category && req.query.category !== "All") {
      filter.category = req.query.category;
    }

    if (req.query.featured === "true") {
      filter.featured = true;
    }

    const meals = await Meal.find(filter).sort({ createdAt: -1 });
    res.json(meals);
  } catch (err) {
    res.status(500).json({ message: "Failed to load meals", error: err.message });
  }
});

// GET /api/meals/:id - Get one meal by ID
app.get("/api/meals/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid meal ID format" });
    }

    const meal = await Meal.findById(req.params.id);
    if (!meal) {
      return res.status(404).json({ message: "Meal not found" });
    }

    res.json(meal);
  } catch (err) {
    res.status(500).json({ message: "Failed to load meal", error: err.message });
  }
});

// POST /api/meals - Add a new meal
app.post("/api/meals", async (req, res) => {
  try {
    const { name, category, price, restaurant, prepTime, description, image, rating, featured } =
      req.body;

    if (!name || !category || price === undefined || !restaurant || !prepTime || !description) {
      return res.status(400).json({
        message: "Please provide name, category, price, restaurant, prepTime, and description",
      });
    }

    const newMeal = await Meal.create({
      name,
      category,
      price: Number(price),
      restaurant,
      prepTime,
      description,
      image: image || "images/meal-burger.jpg",
      rating: rating ? Number(rating) : 4.8,
      featured: Boolean(featured),
    });

    res.status(201).json(newMeal);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// PUT /api/meals/:id - Update an existing meal
app.put("/api/meals/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid meal ID format" });
    }

    const updatedMeal = await Meal.findByIdAndUpdate(req.params.id, req.body, {
      new: true,
      runValidators: true,
    });

    if (!updatedMeal) {
      return res.status(404).json({ message: "Meal not found" });
    }

    res.json(updatedMeal);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// DELETE /api/meals/:id - Delete a meal
app.delete("/api/meals/:id", async (req, res) => {
  try {
    if (!isValidId(req.params.id)) {
      return res.status(400).json({ message: "Invalid meal ID format" });
    }

    const deletedMeal = await Meal.findByIdAndDelete(req.params.id);
    if (!deletedMeal) {
      return res.status(404).json({ message: "Meal not found" });
    }

    res.json({ message: "Meal deleted successfully", id: req.params.id });
  } catch (err) {
    res.status(500).json({ message: "Failed to delete meal", error: err.message });
  }
});

// =====================================
// ORDERS ROUTES (Second Collection)
// =====================================

// GET /api/orders - Get all orders
app.get("/api/orders", async (req, res) => {
  try {
    const orders = await Order.find().sort({ createdAt: -1 });
    res.json(orders);
  } catch (err) {
    res.status(500).json({ message: "Failed to load orders", error: err.message });
  }
});

// POST /api/orders - Create a new order
app.post("/api/orders", async (req, res) => {
  try {
    const { customerName, phone, address, mealName, quantity, totalPrice, notes } = req.body;

    if (!customerName || !phone || !address || !mealName || !quantity || totalPrice === undefined) {
      return res.status(400).json({
        message: "Please provide customerName, phone, address, mealName, quantity, and totalPrice",
      });
    }

    const newOrder = await Order.create({
      customerName,
      phone,
      address,
      mealName,
      quantity: Number(quantity),
      totalPrice: Number(totalPrice),
      notes: notes || "",
    });

    res.status(201).json(newOrder);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Connect to MongoDB and start server
mongoose
  .connect(MONGO_URI)
  .then(() => {
    console.log("Connected to MongoDB");
    app.listen(PORT, () => {
      console.log(`Gahez server running on http://localhost:${PORT}`);
    });
  })
  .catch((err) => {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  });
