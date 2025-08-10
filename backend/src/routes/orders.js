import express from 'express';
import {
  createOrder,
  getUserOrders,
  getOrderById,
  updateOrderStatus,
  getAllOrders,
  getOrderStats
} from '../controllers/orderController.js';
import { authenticate, requireAdmin, requireOwnerOrAdmin } from '../middleware/auth.js';
import { validateObjectId } from '../middleware/validation.js';

const router = express.Router();

// Все маршруты заказов требуют аутентификации
router.use(authenticate);

// @route   POST /api/orders
// @desc    Создание нового заказа
// @access  Private
router.post('/', createOrder);

// @route   GET /api/orders/my
// @desc    Получение заказов текущего пользователя
// @access  Private
router.get('/my', getUserOrders);

// @route   GET /api/orders/:id
// @desc    Получение заказа по ID
// @access  Private (владелец или админ)
router.get('/:id', validateObjectId, getOrderById);

// Административные маршруты
// @route   GET /api/orders
// @desc    Получение всех заказов
// @access  Private/Admin
router.get('/', requireAdmin, getAllOrders);

// @route   GET /api/orders/stats
// @desc    Получение статистики заказов
// @access  Private/Admin
router.get('/stats', requireAdmin, getOrderStats);

// @route   PUT /api/orders/:id/status
// @desc    Обновление статуса заказа
// @access  Private/Admin
router.put('/:id/status', validateObjectId, requireAdmin, updateOrderStatus);

export default router;
