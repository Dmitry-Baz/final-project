import mongoose from 'mongoose';

const cartItemSchema = new mongoose.Schema({
  product: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Product',
    required: true
  },
  quantity: {
    type: Number,
    required: true,
    min: [1, 'Количество должно быть больше 0'],
    default: 1
  },
  price: {
    type: Number,
    required: true
  }
}, {
  _id: false
});

const cartSchema = new mongoose.Schema({
  user: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true,
    unique: true
  },
  items: [cartItemSchema],
  totalAmount: {
    type: Number,
    default: 0
  },
  totalItems: {
    type: Number,
    default: 0
  }
}, {
  timestamps: true
});

// Метод для пересчета итогов корзины
cartSchema.methods.calculateTotals = function() {
  this.totalItems = this.items.reduce((total, item) => total + item.quantity, 0);
  this.totalAmount = this.items.reduce((total, item) => total + (item.price * item.quantity), 0);
  return this;
};

// Middleware для автоматического пересчета при сохранении
cartSchema.pre('save', function(next) {
  this.calculateTotals();
  next();
});

// Метод для добавления товара в корзину
cartSchema.methods.addItem = function(productId, quantity, price) {
  const existingItem = this.items.find(item =>
    item.product.toString() === productId.toString()
  );

  if (existingItem) {
    existingItem.quantity += quantity;
  } else {
    this.items.push({
      product: productId,
      quantity,
      price
    });
  }

  return this.save();
};

// Метод для обновления количества товара
cartSchema.methods.updateItemQuantity = function(productId, quantity) {
  const item = this.items.find(item =>
    item.product.toString() === productId.toString()
  );

  if (item) {
    if (quantity <= 0) {
      this.items = this.items.filter(item =>
        item.product.toString() !== productId.toString()
      );
    } else {
      item.quantity = quantity;
    }
  }

  return this.save();
};

// Метод для удаления товара из корзины
cartSchema.methods.removeItem = function(productId) {
  this.items = this.items.filter(item =>
    item.product.toString() !== productId.toString()
  );
  return this.save();
};

// Метод для очистки корзины
cartSchema.methods.clear = function() {
  this.items = [];
  return this.save();
};

export default mongoose.model('Cart', cartSchema);
