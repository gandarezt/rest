
import React from 'react';
import { Page } from '../types';
import { THEME } from '../constants';

interface LayoutProps {
  children: React.ReactNode;
  currentPage: Page;
  setCurrentPage: (page: Page) => void;
  title: string;
  showBack?: boolean;
  cartCount: number;
}

const Layout: React.FC<LayoutProps> = ({ children, currentPage, setCurrentPage, title, showBack, cartCount }) => {
  return (
    <div className="flex flex-col h-screen max-w-md mx-auto bg-white shadow-xl overflow-hidden relative">
      {/* Top Bar */}
      <header className="flex items-center justify-between px-6 py-4 bg-white sticky top-0 z-50">
        <div className="flex items-center gap-4">
          {showBack && (
            <button onClick={() => setCurrentPage('menu')} className="p-2 -ml-2">
              <i className="fa-solid fa-arrow-left text-xl"></i>
            </button>
          )}
          <h1 className="text-xl font-bold text-[#1A1A1A]">{title}</h1>
        </div>
        <div className="flex items-center gap-3">
          <button 
            onClick={() => setCurrentPage('cart')}
            className="relative p-2"
          >
            <i className="fa-solid fa-cart-shopping text-2xl text-[#3B82F6]"></i>
            {cartCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold rounded-full w-5 h-5 flex items-center justify-center border-2 border-white">
                {cartCount}
              </span>
            )}
          </button>
          {currentPage === 'home' && (
             <i className="fa-solid fa-utensils text-2xl text-[#3B82F6]"></i>
          )}
        </div>
      </header>

      {/* Content Area */}
      <main className="flex-1 overflow-y-auto pb-24 bg-[#F8F9FA]">
        {children}
      </main>

      {/* Bottom Nav */}
      <nav className="fixed bottom-0 left-0 right-0 max-w-md mx-auto bg-white border-t border-gray-100 flex justify-around items-center py-3 z-50">
        <button 
          onClick={() => setCurrentPage('home')}
          className={`flex flex-col items-center gap-1 ${currentPage === 'home' ? 'text-[#3B82F6]' : 'text-gray-400'}`}
        >
          <i className="fa-solid fa-house text-xl"></i>
          <span className="text-[10px] font-medium">Inicio</span>
        </button>
        <button 
          onClick={() => setCurrentPage('menu')}
          className={`flex flex-col items-center gap-1 ${currentPage === 'menu' || currentPage === 'detail' ? 'text-[#3B82F6]' : 'text-gray-400'}`}
        >
          <i className="fa-solid fa-book-open text-xl"></i>
          <span className="text-[10px] font-medium">Menú</span>
        </button>
        <button 
          onClick={() => setCurrentPage('contact')}
          className={`flex flex-col items-center gap-1 ${currentPage === 'contact' ? 'text-[#3B82F6]' : 'text-gray-400'}`}
        >
          <i className="fa-solid fa-address-card text-xl"></i>
          <span className="text-[10px] font-medium">Contacto</span>
        </button>
        <button 
          onClick={() => setCurrentPage('about')}
          className={`flex flex-col items-center gap-1 ${currentPage === 'about' ? 'text-[#3B82F6]' : 'text-gray-400'}`}
        >
          <i className="fa-solid fa-circle-info text-xl"></i>
          <span className="text-[10px] font-medium">Nosotros</span>
        </button>
      </nav>
    </div>
  );
};

export default Layout;
