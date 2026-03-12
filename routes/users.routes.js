import { Router } from 'express';
import {
  getUsers,
  createUser,
  getUserById,
  updateUserById,
  deleteUserById,
} from '../controllers/users.controller.js';

const router = Router();

router
  .route('/')
  .get(getUsers)
  .post(createUser);

router
  .route('/:userId')
  .get(getUserById)
  .put(updateUserById)
  .delete(deleteUserById);

export default router;

