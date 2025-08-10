import mongoose from 'mongoose';
import dotenv from 'dotenv';
import User from '../models/User.js';
import Product from '../models/Product.js';

dotenv.config();

const seedData = async () => {
  try {
    // Подключение к базе данных
    await mongoose.connect(process.env.MONGODB_URI);
    console.log('✅ Подключение к MongoDB установлено');

    // Очистка существующих данных
    await User.deleteMany({});
    await Product.deleteMany({});
    console.log('🗑️ Существующие данные удалены');

    // Создание пользователей
    const users = await User.create([
      {
        name: 'Администратор',
        email: 'admin@store.com',
        password: 'admin123',
        role: 'admin'
      },
      {
        name: 'Обычный пользователь',
        email: 'user@store.com',
        password: 'user123',
        role: 'user'
      },
      {
        name: 'Иван Петров',
        email: 'ivan@example.com',
        password: 'password123',
        role: 'user',
        phone: '+7 (999) 123-45-67'
      }
    ]);
    console.log('👥 Пользователи созданы');

    // Создание товаров
    const products = await Product.create([
      {
        name: 'Смартфон iPhone 15',
        description: 'Новейший iPhone с камерой 48MP, процессором A17 Pro и дисплеем Super Retina XDR 6.1". Доступен в 5 красивых цветах.',
        price: 89990,
        originalPrice: 99990,
        category: 'Смартфоны',
        brand: 'Apple',
        model: 'iPhone 15',
		images: [
          {
            url: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800',
            alt: 'iPhone 15',
            isPrimary: true
          }
        ],
        stock: 50,
        isActive: true,
        isFeatured: true,
        specifications: new Map([
          ['Экран', '6.1" Super Retina XDR'],
          ['Процессор', 'A17 Pro'],
          ['Камера', '48MP основная'],
          ['Память', '128GB'],
          ['Батарея', 'до 20 часов видео']
        ]),
        tags: ['смартфон', 'apple', 'iphone', 'новинка'],
        rating: { average: 4.8, count: 156 }
      },
      {
        name: 'Ноутбук MacBook Air',
        description: 'MacBook Air с чипом M2, 13-дюймовый дисплей Liquid Retina, 8GB памяти и SSD 256GB. Тонкий, легкий и мощный.',
        price: 129990,
        category: 'Компьютеры',
        brand: 'Apple',
        model: 'MacBook Air M2',
        images: [
          {
            url: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
            alt: 'MacBook Air',
            isPrimary: true
          }
        ],
        stock: 25,
        isActive: true,
        isFeatured: true,
        specifications: new Map([
          ['Экран', '13.6" Liquid Retina'],
          ['Процессор', 'Apple M2'],
          ['Память', '8GB'],
          ['Накопитель', '256GB SSD'],
          ['Вес', '1.24 кг']
        ]),
        tags: ['ноутбук', 'apple', 'macbook', 'портативный'],
        rating: { average: 4.9, count: 89 }
      },
	  {
        name: 'Наушники AirPods Pro',
        description: 'Беспроводные наушники с активным шумоподавлением, пространственным звуком и до 6 часов прослушивания.',
        price: 24990,
        originalPrice: 29990,
        category: 'Аудио',
        brand: 'Apple',
        model: 'AirPods Pro 2',
        images: [
          {
            url: 'https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=800',
            alt: 'AirPods Pro',
            isPrimary: true
          }
        ],
        stock: 100,
        isActive: true,
        isFeatured: true,
        specifications: new Map([
          ['Тип', 'Внутриканальные'],
          ['Подключение', 'Bluetooth 5.3'],
          ['Шумоподавление', 'Активное'],
          ['Время работы', '6 часов + 24 часа с кейсом'],
          ['Защита', 'IPX4']
        ]),
        tags: ['наушники', 'apple', 'airpods', 'беспроводные'],
        rating: { average: 4.7, count: 234 }
      },
      {
        name: 'Умные часы Apple Watch',
        description: 'Apple Watch Series 9 с GPS, всегда активным дисплеем Retina, мониторингом здоровья и фитнес-трекером.',
        price: 34990,
        category: 'Носимые устройства',
        brand: 'Apple',
        model: 'Apple Watch Series 9',
        images: [
          {
            url: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
            alt: 'Apple Watch',
            isPrimary: true
          }
        ],
        stock: 75,
        isActive: true,
        isFeatured: false,
        specifications: new Map([
          ['Размер', '45mm'],
          ['Дисплей', 'Always-On Retina'],
          ['Процессор', 'S9 SiP'],
          ['Датчики', 'ЭКГ, SpO2, температура'],
          ['Защита', 'WR50']
        ]),
        tags: ['часы', 'apple', 'watch', 'фитнес'],
        rating: { average: 4.6, count: 167 }
      },
	  {
        name: 'Планшет iPad Air',
        description: 'iPad Air с чипом M1, 10.9-дюймовый дисплей Liquid Retina, поддержка Apple Pencil и Magic Keyboard.',
        price: 67990,
        category: 'Планшеты',
        brand: 'Apple',
        model: 'iPad Air M1',
        images: [
          {
            url: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
            alt: 'iPad Air',
            isPrimary: true
          }
        ],
        stock: 40,
        isActive: true,
        isFeatured: false,
        specifications: new Map([
          ['Экран', '10.9" Liquid Retina'],
          ['Процессор', 'Apple M1'],
          ['Память', '64GB'],
          ['Камера', '12MP широкоугольная'],
          ['Подключение', 'Wi-Fi 6']
        ]),
        tags: ['планшет', 'apple', 'ipad', 'творчество'],
        rating: { average: 4.5, count: 98 }
      },
      {
        name: 'Игровая консоль PlayStation 5',
        description: 'PlayStation 5 с ультрабыстрым SSD, тактильной отдачей DualSense и невероятной графикой в 4K.',
        price: 54990,
        category: 'Игры',
        brand: 'Sony',
        model: 'PlayStation 5',
        images: [
          {
            url: 'https://images.pexels.com/photos/9072316/pexels-photo-9072316.jpeg?auto=compress&cs=tinysrgb&w=800',
            alt: 'PlayStation 5',
            isPrimary: true
          }
        ],
        stock: 15,
        isActive: true,
        isFeatured: true,
        specifications: new Map([
          ['Процессор', 'AMD Zen 2'],
          ['Графика', 'AMD RDNA 2'],
          ['Память', '16GB GDDR6'],
          ['Накопитель', '825GB SSD'],
          ['Разрешение', '4K/120fps']
        ]),
        tags: ['консоль', 'sony', 'playstation', 'игры'],
        rating: { average: 4.8, count: 312 }
      }
    ]);
    console.log('📱 Товары созданы');

    console.log('🎉 База данных успешно заполнена тестовыми данными!');
    console.log('\n📊 Статистика:');
    console.log(`👥 Пользователей: ${users.length}`);
    console.log(`📱 Товаров: ${products.length}`);
    console.log('\n🔐 Тестовые аккаунты:');
    console.log('Админ: admin@store.com / admin123');
    console.log('Пользователь: user@store.com / user123');

    process.exit(0);
  } catch (error) {
    console.error('❌ Ошибка при заполнении базы данных:', error);
    process.exit(1);
  }
};

seedData();
