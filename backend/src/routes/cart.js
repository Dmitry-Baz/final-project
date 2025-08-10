import express from 'express';
import {
  getCart,
  addToCart,
  updateCartItem,
  removeFromCart,
  clearCart
} from '../controllers/cartController.js';
import { authenticate } from '../middleware/auth.js';
import { validateAddToCart, validateObjectId } from '../middleware/validation.js';

const router = express.Router();

// Все маршруты корзины требуют аутентификации
router.use(authenticate);

// @route   GET /api/cart
// @desc    Получение корзины пользователя
// @access  Private
router.get('/', getCart);

// @route   POST /api/cart/add
// @desc    Добавление товара в корзину
// @access  Private
router.post('/add', validateAddToCart, addToCart);

// @route   PUT /api/cart/item/:productId
// @desc    Обновление количества товара в корзине
// @access  Private
router.put('/item/:productId', validateObjectId, updateCartItem);

// @route   DELETE /api/cart/item/:productId
// @desc    Удаление товара из корзины
// @access  Private
router.delete('/item/:productId', validateObjectId, removeFromCart);

// @route   DELETE /api/cart
// @desc    Очистка корзины
// @access  Private
router.delete('/', clearCart);

export default router;
