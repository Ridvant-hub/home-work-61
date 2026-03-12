import { Router } from 'express';
import {
  getArticles,
  createArticle,
  getArticleById,
  updateArticleById,
  deleteArticleById,
} from '../controllers/articles.controller.js';

const router = Router();

router
  .route('/')
  .get(getArticles)
  .post(createArticle);

router
  .route('/:articleId')
  .get(getArticleById)
  .put(updateArticleById)
  .delete(deleteArticleById);

export default router;

