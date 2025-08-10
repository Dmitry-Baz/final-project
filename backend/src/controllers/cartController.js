import Cart from '../models/Cart.js';
import Product from '../models/Product.js';

// @desc    Получение корзины пользователя
// @route   GET /api/cart
// @access  Private
export const getCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id })
      .populate('items.product', 'name price images stock isActive');

    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Фильтрация неактивных товаров
    const activeItems = cart.items.filter(item =>
      item.product && item.product.isActive
    );

    if (activeItems.length !== cart.items.length) {
      cart.items = activeItems;
      await cart.save();
    }

    res.json({
      success: true,
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Ошибка при получении корзины',
      error: error.message
    });
  }
};

// @desc    Добавление товара в корзину
// @route   POST /api/cart/add
// @access  Private
export const addToCart = async (req, res) => {
  try {
    const { productId, quantity = 1 } = req.body;

    // Проверка существования товара
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Товар не найден или недоступен'
      });
    }

   // Проверка наличия на складе
    if (product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Недостаточно товара на складе. Доступно: ${product.stock}`
      });
    }

    // Поиск или создание корзины
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      cart = await Cart.create({ user: req.user._id, items: [] });
    }

    // Добавление товара в корзину
    await cart.addItem(productId, quantity, product.price);

    // Получение обновленной корзины с популяцией
    cart = await Cart.findById(cart._id)
      .populate('items.product', 'name price images stock isActive');

    res.json({
      success: true,
      message: 'Товар добавлен в корзину',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Ошибка при добавлении товара в корзину',
      error: error.message
    });
  }
};

// @desc    Обновление количества товара в корзине
// @route   PUT /api/cart/item/:productId
// @access  Private
export const updateCartItem = async (req, res) => {
  try {
    const { productId } = req.params;
    const { quantity } = req.body;

    if (!quantity || quantity < 0) {
      return res.status(400).json({
        success: false,
        message: 'Некорректное количество'
      });
    }

	// Проверка товара и его наличия
    const product = await Product.findById(productId);
    if (!product || !product.isActive) {
      return res.status(404).json({
        success: false,
        message: 'Товар не найден или недоступен'
      });
    }

    if (quantity > 0 && product.stock < quantity) {
      return res.status(400).json({
        success: false,
        message: `Недостаточно товара на складе. Доступно: ${product.stock}`
      });
    }

    // Поиск корзины
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Корзина не найдена'
      });
    }

    // Обновление количества
    await cart.updateItemQuantity(productId, quantity);

    // Получение обновленной корзины
    cart = await Cart.findById(cart._id)
      .populate('items.product', 'name price images stock isActive');

    res.json({
      success: true,
      message: quantity > 0 ? 'Количество товара обновлено' : 'Товар удален из корзины',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Ошибка при обновлении корзины',
      error: error.message
    });
  }
};

// @desc    Удаление товара из корзины
// @route   DELETE /api/cart/item/:productId
// @access  Private
export const removeFromCart = async (req, res) => {
  try {
    const { productId } = req.params;

    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Корзина не найдена'
      });
    }

    await cart.removeItem(productId);

    // Получение обновленной корзины
    cart = await Cart.findById(cart._id)
      .populate('items.product', 'name price images stock isActive');

    res.json({
      success: true,
      message: 'Товар удален из корзины',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Ошибка при удалении товара из корзины',
      error: error.message
    });
  }
};

// @desc    Очистка корзины
// @route   DELETE /api/cart
// @access  Private
export const clearCart = async (req, res) => {
  try {
    let cart = await Cart.findOne({ user: req.user._id });
    if (!cart) {
      return res.status(404).json({
        success: false,
        message: 'Корзина не найдена'
      });
    }

	await cart.clear();

    res.json({
      success: true,
      message: 'Корзина очищена',
      data: {
        cart
      }
    });
  } catch (error) {
    res.status(500).json({
      success: false,
      message: 'Ошибка при очистке корзины',
      error: error.message
    });
  }
};
