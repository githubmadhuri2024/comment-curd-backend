import mongoose from "mongoose";
import dotenv from "dotenv";
import Product from "./models/Product.js"; // Make sure the path and extension are correct

dotenv.config(); // If you're using .env for DB connection

// 🔗 MongoDB connection
mongoose
  .connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/commentFormDB", {
    useNewUrlParser: true,
    useUnifiedTopology: true,
  })
  .then(() => {
    console.log("MongoDB connected ✅");
    insertSampleProducts();
  })
  .catch((err) => console.error("MongoDB connection error ❌:", err));

// 🛒 Sample data
const sampleProducts = [
  {
    name: "iPhone 14",
    price: 79999,
    description: "Latest Apple smartphone with A15 Bionic chip.",
    image: "iphone14.jpg",
  },
  {
    name: "Samsung Galaxy S22",
    price: 69999,
    description: "Flagship Android smartphone by Samsung.",
    image: "galaxy-s22.jpg",
  },
  {
    name: "OnePlus 11",
    price: 59999,
    description: "High-performance phone with smooth OxygenOS.",
    image: "oneplus11.jpg",
  },
];

// 🚀 Insert Function
async function insertSampleProducts() {
  try {
    await Product.deleteMany(); // Clears existing products
    const result = await Product.insertMany(sampleProducts);
    console.log("Sample data inserted 🎉", result);
    process.exit(); // Exit after insert

  } catch (error) {
    console.error("Error inserting data ❌:", error);
    process.exit(1);
  }
}
