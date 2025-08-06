import React from 'react';
import { Link } from 'react-router-dom';
import { ShoppingBag, Truck, Shield, Headphones } from 'lucide-react';
import { useProducts } from '../contexts/ProductContext';

export default function HomePage() {
  const { products } = useProducts();
  const featuredProducts = products.slice(0, 3);

  const features = [
    {
      icon: <Truck className="w-8 h-8" />,
      title: 'Быстрая доставка',
      description: 'Доставляем по всей России за 1-3 дня'
    },
    {
      icon: <Shield className="w-8 h-8" />,
      title: 'Гарантия качества',
      description: 'Официальная гарантия на все товары'
    },
    {
      icon: <Headphones className="w-8 h-8" />,
      title: 'Поддержка 24/7',
      description: 'Всегда готовы помочь с выбором'
    }
  ];

  return (
    <div className="min-h-screen">
      {/* Hero Section */}
      <section className="bg-gradient-to-r from-blue-600 via-purple-600 to-blue-800 text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-24">
          <div className="text-center">
            <h1 className="text-5xl md:text-6xl font-bold mb-6 animate-fade-in">
              Добро пожаловать в <span className="text-yellow-300">TechStore</span>
            </h1>
            <p className="text-xl md:text-2xl mb-8 text-blue-100">
              Лучшие технологии по лучшим ценам
            </p>
            <Link
              to="/products"
              className="inline-flex items-center bg-white text-blue-600 px-8 py-4 rounded-full text-lg font-semibold hover:bg-blue-50 transition-all transform hover:scale-105 shadow-lg"
            >
              <ShoppingBag className="w-5 h-5 mr-2" />
              Смотреть товары
            </Link>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Почему выбирают нас?</h2>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="text-center p-8 bg-white rounded-xl shadow-md hover:shadow-lg transition-shadow">
                <div className="text-blue-600 mb-4 flex justify-center">
                  {feature.icon}
                </div>
                <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
                <p className="text-gray-600">{feature.description}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

	  {/* Featured Products */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-gray-900 mb-4">Рекомендуемые товары</h2>
            <p className="text-gray-600">Самые популярные товары этого месяца</p>
          </div>
          <div className="grid md:grid-cols-3 gap-8">
            {featuredProducts.map(product => (
              <Link key={product.id} to={`/products/${product.id}`} className="group">
                <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-xl transition-all transform group-hover:scale-105">
                  <div className="aspect-w-16 aspect-h-12 overflow-hidden">
                    <img
                      src={product.image}
                      alt={product.name}
                      className="w-full h-48 object-cover group-hover:scale-110 transition-transform duration-300"
                    />
                  </div>
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-2">{product.name}</h3>
                    <p className="text-gray-600 text-sm mb-4 line-clamp-2">{product.description}</p>
                    <div className="flex justify-between items-center">
                      <span className="text-2xl font-bold text-blue-600">
                        {product.price.toLocaleString('ru-RU')} ₽
                      </span>
                      <span className="text-xs text-gray-500 bg-gray-100 px-2 py-1 rounded">
                        {product.category}
                      </span>
                    </div>
                  </div>
                </div>
              </Link>
            ))}
          </div>
          <div className="text-center mt-10">
            <Link to="/products" className="bg-blue-600 text-white px-8 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium">
              Посмотреть все товары
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
