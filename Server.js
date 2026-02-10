import express from 'express';
import mongoose from 'mongoose';
import cors from 'cors';
import commentRoutes from './routes/commentRoutes.js';
import productRoute from './routes/productRoute.js';
import userRoutes from './routes/userRoutes.js';

import { User } from './models/User.js';
import dotenv from 'dotenv';
import bodyParser from 'body-parser';
dotenv.config();

const app = express();
app.use(cors());
app.use(bodyParser.json());
app.use(express.json());

app.use('/api', commentRoutes);
app.use('/api/products',productRoute);
app.use('/api/users',userRoutes);
app.use('/api/tasks', require('./routes/taskRoutes'));

app.use("/uploads", express.static("uploads"));

mongoose.connect(process.env.MONGO_URI, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
}).then(async() => {
  console.log('MongoDB connected');
    await User.updateMany({}, { $set: { mobile: "" } });
  console.log("Mobile field added to all users");

  app.listen(5000, () => console.log(`Server running on port ${process.env.PORT}`));
}).catch(err => console.error(err));

