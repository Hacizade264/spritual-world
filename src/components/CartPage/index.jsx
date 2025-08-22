import React from 'react';
import { useApp } from '../../context/AppContext';

const CartPage = () => {
  const { cart, setCart, setCurrentPage } = useApp();

  const increment = (id) => {
    setCart(prev =>
      prev.map(item =>
        item.id === id ? { ...item, quantity: item.quantity + 1 } : item
      )
    );
  };

  const decrement = (id) => {
    setCart(prev =>
      prev
        .map(item =>
          item.id === id ? { ...item, quantity: Math.max(1, item.quantity - 1) } : item
        )
        .filter(item => item.quantity > 0)
    );
  };

  const removeItem = (id) => {
    setCart(prev => prev.filter(item => item.id !== id));
  };

  const clearCart = () => {
    setCart([]);
  };

  const totalPrice = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <div className="min-h-screen bg-gradient-to-br from-pink-200 via-white to-purple-200 pt-24 px-4">
      <div className="max-w-5xl mx-auto">
        <button
          onClick={() => setCurrentPage('shop')}
          className="mb-6 bg-white/80 backdrop-blur-sm px-4 py-2 rounded-xl font-medium hover:bg-white/100 transition text-black"
        >
          ← Mağazaya Qayıt
        </button>

        <h1 className="font-cinzel text-3xl font-bold text-gray-700 mb-8 text-center">
          Səbətiniz
        </h1>

        {cart.length === 0 ? (
          <div className="text-center py-12">
            <div className="text-6xl mb-4">🛒</div>
            <h3 className="font-inter text-gray-500">Səbətiniz boşdur</h3>
            <p className="font-inter text-gray-400">Məhsulları seçmək üçün mağazaya qayıdın</p>
          </div>
        ) : (
          <div className="space-y-6">
            {cart.map(item => (
              <div
                key={item.id}
                className="bg-white/80 backdrop-blur-sm p-6 rounded-2xl shadow-lg flex items-center justify-between border border-gray-200"
              >
                <div className="flex items-center space-x-4">
                  <div className="text-5xl">{item.image}</div>
                  <div>
                    <h3 className="font-cinzel text-lg font-bold text-gray-800">{item.name}</h3>
                    <p className="font-inter text-gray-600">{item.price} AZN</p>
                  </div>
                </div>

                <div className="flex items-center space-x-4">
                  <div className="flex items-center border rounded-xl overflow-hidden">
                    <button
                      onClick={() => decrement(item.id)}
                      className="px-3 py-1 bg-pink-500 text-white font-bold hover:bg-pink-500 transition"
                    >
                      -
                    </button>
                    <span className="px-4 py-1 font-medium text-gray-800">{item.quantity}</span>
                    <button
                      onClick={() => increment(item.id)}
                      className="px-3 py-1 bg-pink-500 text-white font-bold hover:bg-pink-500 transition"
                    >
                      +
                    </button>
                  </div>
                  <button
                    onClick={() => removeItem(item.id)}
                    className="px-3 py-1 bg-red-500 text-white rounded-xl hover:bg-red-400 transition"
                  >
                    Sil
                  </button>
                </div>
              </div>
            ))}

            <div className="text-right font-cinzel text-2xl font-bold text-gray-700 mt-4">
              Ümumi: {totalPrice} AZN
            </div>

            <div className="mt-6 flex justify-end gap-4">
              <button
                onClick={clearCart}
                className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-red-500 transition"
              >
                Səbəti Tam Boşalt
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CartPage;
