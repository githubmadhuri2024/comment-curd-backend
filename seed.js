import mongoose  from 'mongoose';
import dotenv from 'dotenv';
import { Comment } from './models/Comment.js';
dotenv.config();
mongoose.connect(process.env.MONGO_URL,{
  useNewUrlParser: true,
  useUnifiedTopology: true,

})
.then(() => {
  console.log("Connected to MongoDB");
  insertSampleComments(); // 2. Insert data after connection
})
.catch((err) => console.error("MongoDB connection error:", err));
const insertSampleComments=async()=>{
  try{
    await Comment.deleteMany();
    await Comment.insertMany([
      { name: "Madhuri", message: "This is my first comment!" },
      { name: "Raj", message: "Learning Node and MongoDB is fun." },
      { name: "Priya", message: "React.js frontend is connected." }
    ]);
    console.log("✅ Sample comments inserted");
mongoose.disconnect();

  }
  catch(err){
      console.log("✅ Sample comments inserted");
  }

}