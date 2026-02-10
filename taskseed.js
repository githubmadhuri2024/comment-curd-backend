import mongoose  from 'mongoose';
import dotenv from 'dotenv';
import {Task}  from './Task.js';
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
    await Task.deleteMany();
    await Task.insertMany([
      { title: "task one  title", description: "This is my first description",completed:"false"},
     { title: "task second  title", description: "This is my  second description",completed:"false"},
    { title: "task third title", description: "This is my third description",completed:"false"},

    
    ]);
    console.log("✅ Sample comments inserted");
mongoose.disconnect();

  }
  catch(err){
      console.log("✅ Sample comments inserted");
  }

}