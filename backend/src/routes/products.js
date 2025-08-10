import express from 'express';
import {
  getAllProducts,
  getProductById,
  createProduct,
  updateProduct,
  deleteProduct,
  getFeaturedProducts,
  getProductsByCategory,
  searchProducts
} from '../controllers/productController.js';
import { authenticate, requireAdmin } from '../middleware/auth.js';
import {
  validateProductCreation,
  validateProductUpdate,
  validateObjectId,
  validateProductSearch
} from '../middleware/validation.js';

const router = express.Router();

// @route   GET /api/products
// @desc    Получение всех товаров с фильтрацией и пагинацией
// @access  Public
router.get('/', validateProductSearch, getAllProducts);

// @route   GET /api/products/search
// @desc    Поиск товаров
// @access  Public
router.get('/search', validateProductSearch, searchProducts);

// @route   GET /api/products/featured
// @desc    Получение рекомендуемых товаров
// @access  Public
router.get('/featured', getFeaturedProducts);

// @route   GET /api/products/category/:category
// @desc    Получение товаров по категории
// @access  Public
router.get('/category/:category', getProductsByCategory);

// @route   GET /api/products/:id
// @desc    Получение товара по ID
// @access  Public
router.get('/:id', validateObjectId, getProductById);

// Защищенные маршруты (только для администраторов)
router.use(authenticate);
router.use(requireAdmin);

// @route   POST /api/products
// @desc    Создание нового товара
// @access  Private/Admin
router.post('/', validateProductCreation, createProduct);

// @route   PUT /api/products/:id
// @desc    Обновление товара
// @access  Private/Admin
router.put('/:id', validateObjectId, validateProductUpdate, updateProduct);

// @route   DELETE /api/products/:id
// @desc    Удаление товара
// @access  Private/Admin
router.delete('/:id', validateObjectId, deleteProduct);

export default router;
