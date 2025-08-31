import { Router } from 'express';

import {
  createUser,
  getUser,
  getUsers,
  updateUser,
  deleteUser,
  changePassword,
} from '@controllers/user-controller.js';

const router = Router();

// User CRUD routes
router.post('/', createUser);
router.get('/', getUsers);
router.get('/:id', getUser);
router.put('/:id', updateUser);
router.delete('/:id', deleteUser);

// Password management
router.put('/:id/password', changePassword);

export default router;
