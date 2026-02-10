import mongoose from "mongoose";
import dotenv from "dotenv";
import { User } from "./models/User.js";

dotenv.config();

mongoose.connect(process.env.MONGO_URI || "mongodb://127.0.0.1:27017/commentFormDB", {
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
    username: "madhuri",
    email: "madhuri@gmail.com",
    password: "abc123",
  },
{
    username: "suresh",
    email: "suresh@gmail.com",
    password: "abc123",
  },
  {
    username: "siva",
    email: "siva@gmail.com",
     password: "abc123",
  },


];

// 🚀 Insert Function
async function insertSampleProducts() {
  try {
      await User.deleteMany(); // Clears existing products
      const result = await User.insertMany(sampleProducts);
      console.log("Sample data inserted 🎉", result);
      process.exit(); // Exit after insert

  } catch (error) {
    console.error("Error inserting data ❌:", error);
    process.exit(1);
  }
}
