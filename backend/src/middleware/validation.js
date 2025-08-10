import { body, param, query, validationResult } from 'express-validator';

// Middleware для обработки результатов валидации
export const handleValidationErrors = (req, res, next) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({
      success: false,
      message: 'Ошибки валидации',
      errors: errors.array()
    });
  }
  next();
};

// Валидация регистрации пользователя
export const validateUserRegistration = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 50 })
    .withMessage('Имя должно содержать от 2 до 50 символов'),
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Введите корректный email'),
  body('password')
    .isLength({ min: 6 })
    .withMessage('Пароль должен содержать минимум 6 символов'),
  handleValidationErrors
];

// Валидация входа пользователя
export const validateUserLogin = [
  body('email')
    .isEmail()
    .normalizeEmail()
    .withMessage('Введите корректный email'),
  body('password')
    .notEmpty()
    .withMessage('Пароль обязателен'),
  handleValidationErrors
];

// Валидация создания товара
export const validateProductCreation = [
  body('name')
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Название должно содержать от 2 до 100 символов'),
  body('description')
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Описание должно содержать от 10 до 2000 символов'),
  body('price')
    .isFloat({ min: 0 })
    .withMessage('Цена должна быть положительным числом'),
  body('category')
    .isIn(['Электроника', 'Компьютеры', 'Смартфоны', 'Планшеты', 'Аудио', 'Носимые устройства', 'Игры', 'Аксессуары'])
    .withMessage('Выберите корректную категорию'),
  body('brand')
    .trim()
    .notEmpty()
    .withMessage('Бренд обязателен'),
  body('stock')
    .isInt({ min: 0 })
    .withMessage('Количество на складе должно быть неотрицательным числом'),
  handleValidationErrors
];

// Валидация обновления товара
export const validateProductUpdate = [
  body('name')
    .optional()
    .trim()
    .isLength({ min: 2, max: 100 })
    .withMessage('Название должно содержать от 2 до 100 символов'),
  body('description')
    .optional()
    .trim()
    .isLength({ min: 10, max: 2000 })
    .withMessage('Описание должно содержать от 10 до 2000 символов'),
  body('price')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Цена должна быть положительным числом'),
  body('category')
    .optional()
    .isIn(['Электроника', 'Компьютеры', 'Смартфоны', 'Планшеты', 'Аудио', 'Носимые устройства', 'Игры', 'Аксессуары'])
    .withMessage('Выберите корректную категорию'),
  body('stock')
    .optional()
    .isInt({ min: 0 })
    .withMessage('Количество на складе должно быть неотрицательным числом'),
  handleValidationErrors
];

// Валидация добавления в корзину
export const validateAddToCart = [
  body('productId')
    .isMongoId()
    .withMessage('Некорректный ID товара'),
  body('quantity')
    .isInt({ min: 1 })
    .withMessage('Количество должно быть положительным числом'),
  handleValidationErrors
];

// Валидация MongoDB ObjectId
export const validateObjectId = [
  param('id')
    .isMongoId()
    .withMessage('Некорректный ID'),
  handleValidationErrors
];

// Валидация параметров поиска товаров
export const validateProductSearch = [
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Номер страницы должен быть положительным числом'),
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Лимит должен быть от 1 до 100'),
  query('minPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Минимальная цена должна быть неотрицательным числом'),
  query('maxPrice')
    .optional()
    .isFloat({ min: 0 })
    .withMessage('Максимальная цена должна быть неотрицательным числом'),
  handleValidationErrors
];
