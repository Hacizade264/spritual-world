import React, { createContext, useContext, useState, useEffect } from 'react';

export const AppContext = createContext();

export const AppProvider = ({ children }) => {
  const [currentPage, setCurrentPageState] = useState('home');
  const [user, setUser] = useState(null);

  const [cart, setCart] = useState(() => {
    const saved = localStorage.getItem('cart');
    return saved ? JSON.parse(saved) : [];
  });

  const [communityPosts, setCommunityPosts] = useState([]);

  const setCurrentPage = (page) => {
    setCurrentPageState(page);
    window.history.pushState({ page }, '', `#${page}`);
  };

  useEffect(() => {
    localStorage.setItem('cart', JSON.stringify(cart));
  }, [cart]);


  useEffect(() => {
    const handlePopState = (event) => {
      const pageFromState = event.state?.page;
      const pageFromHash = window.location.hash.replace('#', '');
      if (pageFromState) {
        setCurrentPageState(pageFromState);
      } else if (pageFromHash) {
        setCurrentPageState(pageFromHash);
      } else {
        setCurrentPageState('home');
      }
    };

    window.addEventListener('popstate', handlePopState);

    const initialPage = window.location.hash.replace('#', '');
    if (initialPage) {
      setCurrentPageState(initialPage);
    }

    return () => {
      window.removeEventListener('popstate', handlePopState);
    };
  }, []);

  return (
    <AppContext.Provider
      value={{
        currentPage,
        setCurrentPage,
        user,
        setUser,
        cart,
        setCart,
        communityPosts,
        setCommunityPosts,
      }}
    >
      {children}
    </AppContext.Provider>
  );
};

export const useApp = () => useContext(AppContext);

