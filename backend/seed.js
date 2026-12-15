require("dotenv").config();
const mongoose = require("mongoose");
const Meal = require("./models/Meal");
const Order = require("./models/Order");
const meals = require("./data");

const MONGO_URI = process.env.MONGO_URI || "mongodb://127.0.0.1:27017/gahez";

async function seedDatabase() {
  try {
    await mongoose.connect(MONGO_URI);
    console.log("Connected to MongoDB:", MONGO_URI);

    // Clear old meals and insert fresh seed data
    await Meal.deleteMany({});
    const insertedMeals = await Meal.insertMany(meals);
    console.log(`Seeded ${insertedMeals.length} meals successfully.`);

    // Seed sample orders only if none exist yet
    const orderCount = await Order.countDocuments();
    if (orderCount === 0) {
      await Order.insertMany([
        {
          customerName: "Karim Hassan",
          phone: "01012345678",
          address: "14 Fouad Street, Downtown, Alexandria",
          mealName: "Classic Smash Burger",
          quantity: 2,
          totalPrice: 370,
          notes: "Extra cheddar sauce on the side",
        },
        {
          customerName: "Yasmine Tarek",
          phone: "01298765432",
          address: "28 Stanley Corniche, Alexandria",
          mealName: "Wood-Fired Margherita",
          quantity: 1,
          totalPrice: 210,
          notes: "Please ring the doorbell",
        },
      ]);
      console.log("Seeded 2 sample orders.");
    }

    await mongoose.connection.close();
    console.log("Database seeding complete.");
    process.exit(0);
  } catch (err) {
    console.error("Error seeding database:", err.message);
    process.exit(1);
  }
}

seedDatabase();
