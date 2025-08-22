import React, { useState } from 'react';
import { useApp } from '../../context/AppContext';

const ShopPage = () => {
  const { setCart } = useApp(); 
  const [selectedCategory, setSelectedCategory] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');

  const categories = [
    { id: 'all', name: 'Hamısı', icon: '🌟' },
    { id: 'cards', name: 'Tarot Kartları', icon: '🔮' },
    { id: 'books', name: 'Ruhani Kitablar', icon: '📚' },
    { id: 'crystals', name: 'Kristallar', icon: '💎' },
    { id: 'meditation', name: 'Meditasiya', icon: '🧘' },
    { id: 'candles', name: 'Şamlar', icon: '🕯️' }
  ];

  const products = [
    { id: 1, name: "Rider-Waite Tarot Dəsti", category: "cards", price: 45, image: "🔮", description: "Klassik və ən populyar tarot kartları dəsti", rating: 5 },
    { id: 2, name: "Ametist Kristal", category: "crystals", price: 25, image: "💜", description: "Ruhani qoruma və aydınlıq üçün təbii ametist", rating: 5 },
    { id: 3, name: "Ruhani İnkişaf Kitabı", category: "books", price: 30, image: "📖", description: "Özünü tanıma və ruhani böyümə üçün təlimat", rating: 4 },
    { id: 4, name: "Lavanda Meditasiya Şamı", category: "candles", price: 15, image: "🕯️", description: "Rahatlaşdırıcı lavanda ətri ilə təbii şam", rating: 5 },
    { id: 5, name: "Çakra Balans Dəsti", category: "meditation", price: 60, image: "🌈", description: "7 çakra üçün kristal və meditasiya təlimatı", rating: 5 },
    { id: 6, name: "Gül Kvarsı", category: "crystals", price: 20, image: "🌸", description: "Sevgi və şəfqət enerjisi üçün gül kvarsı", rating: 4 }
  ];

  const filteredProducts = products.filter((product) => {
    const inCategory = selectedCategory === 'all' || product.category === selectedCategory;
    const inSearch = product.name.toLowerCase().includes(searchTerm.toLowerCase());
    return inCategory && inSearch;
  });

  const addToCart = (product) => {
    setCart((prev) => {
      const existing = prev.find((item) => item.id === product.id);
      if (existing) {
        return prev.map((item) =>
          item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
        );
      }
      return [...prev, { ...product, quantity: 1 }];
    });
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-white to-purple-200 pt-24">
      <div className="max-w-7xl mx-auto px-4 py-8">

        <div className="text-center mb-12">
          <h1 className="font-cinzel text-4xl font-bold text-gray-800 mb-4">Ruhani Mağaza</h1>
          <p className="font-inter text-gray-700 max-w-2xl mx-auto">
            Ruhani yolculuğunuz üçün lazım olan hər şey - tarot kartları, kristallar, kitablar və daha çoxu
          </p>
        </div>


        <div className="mb-8 flex flex-col md:flex-row gap-4 items-center justify-between">
          <div className="relative flex-1 max-w-md">
            <input
              type="text"
              placeholder="Məhsul axtarın..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-3 border border-pink-200 rounded-xl focus:ring-2 focus:ring-pink-500 focus:border-transparent text-gray-700"
            />
            <span className="absolute left-3 top-3 text-gray-400">🔍</span>
          </div>

          <div className="flex flex-wrap gap-2">
            {categories.map((category) => (
              <button
                key={category.id}
                onClick={() => setSelectedCategory(category.id)}
                className={`flex items-center space-x-2 px-4 py-2 rounded-xl transition-all ${
                  selectedCategory === category.id
                    ? 'bg-pink-600 text-white'
                    : 'bg-white text-gray-700 hover:bg-pink-50 border border-pink-200'
                }`}
              >
                <span>{category.icon}</span>
                <span className="font-inter text-sm">{category.name}</span>
              </button>
            ))}
          </div>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
          {filteredProducts.map((product) => (
            <div
              key={product.id}
              className="bg-black/50 shadow-xl backdrop-blur-sm rounded-2xl p-6 hover:shadow-2xl hover:-translate-y-1 transition-all duration-300 border border-gray-700 group"
            >
              <div className="text-center">
                <div className="text-6xl mb-4 group-hover:scale-110 transition-transform">{product.image}</div>
                <h3 className="font-cinzel text-lg font-bold text-white mb-2">{product.name}</h3>
                <p className="font-inter text-white text-sm mb-4">{product.description}</p>
                <div className="flex justify-center mb-4">
                  {[...Array(5)].map((_, i) => (
                    <span
                      key={i}
                      className={`text-lg ${i < product.rating ? 'text-yellow-400' : 'text-white'}`}
                    >
                      ⭐
                    </span>
                  ))}
                </div>
                <div className="flex items-center justify-between">
                  <span className="font-cinzel text-2xl font-bold text-white">
                    {product.price} AZN
                  </span>
                  <button
                    onClick={() => addToCart(product)}
                    className="bg-gradient-to-r from-pink-600 to-purple-600 text-white px-4 py-2 rounded-xl font-inter text-sm hover:shadow-lg transition-all duration-300"
                  >
                    Səbətə At
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>

        {filteredProducts.length === 0 && (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">😕</div>
            <h3 className="font-cinzel text-xl text-black mb-2">Məhsul tapılmadı</h3>
            <p className="font-inter text-black">Axtarış kriteriyalarınızı dəyişdirməyi cəhd edin</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default ShopPage;
