import React, { createContext, useContext, useState } from 'react';

export interface Product {
  id: string;
  name: string;
  price: number;
  description: string;
  image: string;
  category: string;
}

interface ProductContextType {
  products: Product[];
  getProduct: (id: string) => Product | undefined;
}

const ProductContext = createContext<ProductContextType | undefined>(undefined);

const mockProducts: Product[] = [
  {
    id: '1',
    name: 'Смартфон iPhone 15',
    price: 89990,
    description: 'Новейший iPhone с камерой 48MP, процессором A17 Pro и дисплеем Super Retina XDR 6.1". Доступен в 5 красивых цветах.',
    image: 'https://images.pexels.com/photos/788946/pexels-photo-788946.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Электроника'
  },
  {
    id: '2',
    name: 'Ноутбук MacBook Air',
    price: 129990,
    description: 'MacBook Air с чипом M2, 13-дюймовый дисплей Liquid Retina, 8GB памяти и SSD 256GB. Тонкий, легкий и мощный.',
    image: 'https://images.pexels.com/photos/18105/pexels-photo.jpg?auto=compress&cs=tinysrgb&w=800',
    category: 'Компьютеры'
  },
  {
    id: '3',
    name: 'Наушники AirPods Pro',
    price: 24990,
    description: 'Беспроводные наушники с активным шумоподавлением, пространственным звуком и до 6 часов прослушивания.',
    image: 'https://images.pexels.com/photos/8534088/pexels-photo-8534088.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Аудио'
  },
  {
    id: '4',
    name: 'Умные часы Apple Watch',
    price: 34990,
    description: 'Apple Watch Series 9 с GPS, всегда активным дисплеем Retina, мониторингом здоровья и фитнес-трекером.',
    image: 'https://images.pexels.com/photos/437037/pexels-photo-437037.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Носимые устройства'
  },
  {
    id: '5',
    name: 'Планшет iPad Air',
    price: 67990,
    description: 'iPad Air с чипом M1, 10.9-дюймовый дисплей Liquid Retina, поддержка Apple Pencil и Magic Keyboard.',
    image: 'https://images.pexels.com/photos/1334597/pexels-photo-1334597.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Планшеты'
  },
  {
    id: '6',
    name: 'Игровая консоль PlayStation 5',
    price: 54990,
    description: 'PlayStation 5 с ультрабыстрым SSD, тактильной отдачей DualSense и невероятной графикой в 4K.',
    image: 'https://images.pexels.com/photos/9072316/pexels-photo-9072316.jpeg?auto=compress&cs=tinysrgb&w=800',
    category: 'Игры'
  }
];

export function ProductProvider({ children }: { children: React.ReactNode }) {
  const [products] = useState<Product[]>(mockProducts);

  const getProduct = (id: string): Product | undefined => {
    return products.find(product => product.id === id);
  };

  const value = {
    products,
    getProduct
};

return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  );
}

export function useProducts() {
  const context = useContext(ProductContext);
  if (context === undefined) {
    throw new Error('useProducts must be used within a ProductProvider');
  }
  return context;
}
