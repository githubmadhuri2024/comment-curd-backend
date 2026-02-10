import express from 'express';
import { getComments,getCommentbyId,createComment, updateComment, deleteComment } from '../controllers/commentController.js';

const router = express.Router();

router.get('/comments', getComments);
router.get('/comments/:id',getCommentbyId);
router.post('/comments', createComment);
router.put('/comments/:id', updateComment);
router.delete('/comments/:id', deleteComment);

export default router;
