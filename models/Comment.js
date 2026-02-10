import mongoose from 'mongoose';

const commentSchema = new mongoose.Schema({
  name: String,
  message: String,
  createdAt: { type: Date, default: Date.now }
});

export const Comment = mongoose.model("Comment", commentSchema);

