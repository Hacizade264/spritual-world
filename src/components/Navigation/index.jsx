import React, { useState, useContext } from 'react';
import { AppContext } from '../../context/AppContext';

const useApp = () => useContext(AppContext);

const Navigation = () => {
  const { currentPage, setCurrentPage, user, cart } = useApp();
  const [isMenuOpen, setIsMenuOpen] = useState(false);

  const menuItems = [
    { id: 'home', label: 'Ana Səhifə', icon: '🏠' },
    { id: 'shop', label: 'Mağaza', icon: '🛍' },
    { id: 'mirror', label: 'Ayna Kartı', icon: '🪞' },
    { id: 'community', label: 'İcma Divarı', icon: '💌' },
    { id: 'risingSign', label: 'Yüksələn Bürc', icon: '✨' },
    { id: 'journal', label: 'Jurnalım', icon: '✍' },
  ];

  const handleMenuItemClick = (id) => {
    setCurrentPage(id);
    setIsMenuOpen(false); 
  };

  return (
    <nav className="fixed top-0 w-full bg-white/70 backdrop-blur-md z-50 border-b border-gray-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center py-8">

          <div
            onClick={() => setCurrentPage('home')}
            className="font-cinzel text-2xl font-bold bg-gradient-to-r from-purple-600 to-pink-500 bg-clip-text text-transparent cursor-pointer"
          >
            Spiritüal Dünya
          </div>

          <div className="hidden lg:flex justify-start gap-x-4 items-center">
            {menuItems.map(({ id, label, icon }) => (
              <button
                key={id}
                onClick={() => setCurrentPage(id)}
                className={`flex items-center space-x-2 px-3 py-2 rounded-lg transition-all ${
                  currentPage === id
                    ? 'bg-purple-100 text-purple-700'
                    : 'text-gray-600 hover:text-purple-600 hover:bg-purple-50'
                }`}
              >
                <span>{icon}</span>
                <span className="font-inter text-sm">{label}</span>
              </button>
            ))}
          </div>

          <div className="flex items-center space-x-4">
            <button
              onClick={() => setCurrentPage('cart')}
              className="relative p-2 text-gray-600 hover:text-purple-600"
            >
              🛒
              {cart.length > 0 && (
                <span className="absolute -top-1 -right-1 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cart.reduce((sum, item) => sum + item.quantity, 0)}
                </span>
              )}
            </button>

            {user && (
              <button
                onClick={() => setCurrentPage('profile')}
                className="flex items-center space-x-2 bg-purple-100 px-3 py-2 rounded-lg"
              >
                <span>👤</span>
                <span className="font-inter text-sm">{user.name}</span>
              </button>
            )}

            <button
              onClick={() => setIsMenuOpen(!isMenuOpen)}
              className="lg:hidden p-2 text-gray-600"
              aria-label="Toggle menu"
            >
              <svg
                className="w-6 h-6"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d={
                    isMenuOpen
                      ? "M6 18L18 6M6 6l12 12"
                      : "M4 6h16M4 12h16M4 18h16"
                  }
                />
              </svg>
            </button>
          </div>
        </div>

        {isMenuOpen && (
          <div className="lg:hidden pb-4 border-t border-gray-200">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 mt-2">
              {menuItems.map(({ id, label, icon }) => (
                <button
                  key={id}
                  onClick={() => handleMenuItemClick(id)}
                  className={`flex items-center space-x-2 p-3 rounded-lg transition-all ${
                    currentPage === id
                      ? 'bg-purple-100 text-purple-700'
                      : 'text-gray-600 hover:bg-purple-50'
                  }`}
                >
                  <span>{icon}</span>
                  <span className="font-inter text-sm">{label}</span>
                </button>
              ))}
    
              <button
                onClick={() => { setCurrentPage('cart'); setIsMenuOpen(false); }}
                className="flex items-center space-x-2 p-3 rounded-lg text-gray-600 hover:bg-purple-50"
              >
                <span>🛒</span>
                <span className="font-inter text-sm">Səbət</span>
                {cart.length > 0 && (
                  <span className="ml-2 bg-purple-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cart.reduce((sum, item) => sum + item.quantity, 0)}
                  </span>
                )}
              </button>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
