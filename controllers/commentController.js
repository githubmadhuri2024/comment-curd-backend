import { Comment } from '../models/Comment.js';

export const getComments = async (req, res) => {
  const comments = await Comment.find().sort({ createdAt: -1 });
  res.json(comments);
};

export const getCommentbyId=async(req,res)=>{ 
  try{
  const comment=await Comment.findById(req.params.id);
      if (!comment) return res.status(404).json({ message: 'Comment not found' });

    res.json(comment);
  }
  catch(error){
        res.status(400).json({ message: 'Invalid ID format' });

  }

}

export const createComment = async (req, res) => {
  const { name, message } = req.body;
  const comment = new Comment({ name, message });
  await comment.save();
  res.status(201).json(comment);
};

export const updateComment = async (req, res) => {
  const { id } = req.params;
  const { name, message } = req.body;
  const updated = await Comment.findByIdAndUpdate(id, { name, message }, { new: true });
  res.json(updated);
};

export const deleteComment = async (req, res) => {
  const { id } = req.params;
  await Comment.findByIdAndDelete(id);
  res.json({ message: 'Comment deleted' });
};
