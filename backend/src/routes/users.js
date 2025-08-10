import express from 'express';
import {
  getAllUsers,
  getUserById,
  updateUser,
  deleteUser,
  getUserStats
} from '../controllers/userController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/validation.js';

const router = express.Router();

// Все маршруты требуют аутентификации и прав администратора
router.use(authenticate);
router.use(requireAdmin);

// @route   GET /api/users
// @desc    Получение всех пользователей
// @access  Private/Admin
router.get('/', getAllUsers);

// @route   GET /api/users/stats
// @desc    Получение статистики пользователей
// @access  Private/Admin
router.get('/stats', getUserStats);

// @route   GET /api/users/:id
// @desc    Получение пользователя по ID
// @access  Private/Admin
router.get('/:id', validateObjectId, getUserById);

// @route   PUT /api/users/:id
// @desc    Обновление пользователя
// @access  Private/Admin
router.put('/:id', validateObjectId, updateUser);

// @route   DELETE /api/users/:id
// @desc    Удаление пользователя
// @access  Private/Admin
router.delete('/:id', validateObjectId, deleteUser);

export default router;
