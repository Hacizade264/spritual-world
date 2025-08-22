import React from 'react';
import Header from './components/Header';
import Footer from './components/Footer';
import Navigation from './components/Navigation';
import HomePage from './components/HomePage';
import ShopPage from './components/ShopPage';
import RisingSignCalculator from './components/RisingSignCalculator';
import CommunityWallPage from './components/CommunityWallPage';
import MirrorCardPage from './components/MirrorCardPage';
import CartPage from './components/CartPage';
import { CalendarPage, JournalPage, RitualsPage } from './components/OtherPages';
import { AppProvider, useApp } from './context/AppContext';

function AppContent() {
  const { currentPage } = useApp();

  return (
    <div className="flex flex-col min-h-screen bg-black text-white">
      <Header />
      <main className="flex-grow">
        {currentPage === 'shop' && <ShopPage />}
        {currentPage === 'risingSign' && <RisingSignCalculator />}
        {currentPage === 'community' && <CommunityWallPage />}
        {currentPage === 'calendar' && <CalendarPage />}
        {currentPage === 'journal' && <JournalPage />}
        {currentPage === 'rituals' && <RitualsPage />}
        {currentPage === 'mirror' && <MirrorCardPage />}
        {currentPage === 'cart' && <CartPage />}
        {currentPage === 'home' && <HomePage />}
      </main>
      <Navigation />
      <Footer className="mt-auto" />
    </div>
  );
}

function App() {
  return (
    <AppProvider>
      <AppContent />
    </AppProvider>
  );
}

export default App;
