
import React, { useState } from 'react';
import { Category, Product } from '../types';
import { PRODUCTS } from '../constants';

interface MenuProps {
  onProductClick: (product: Product) => void;
  onAddToCart: (product: Product) => void;
}

const Menu: React.FC<MenuProps> = ({ onProductClick, onAddToCart }) => {
  const [activeTab, setActiveTab] = useState<Category>(Category.Platos);
  const [search, setSearch] = useState('');

  const filteredProducts = PRODUCTS.filter(p => {
    const matchesCategory = activeTab === Category.Todos || p.category === activeTab;
    const matchesSearch = p.name.toLowerCase().includes(search.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="flex flex-col">
      {/* Search Bar */}
      <div className="px-6 py-4 sticky top-0 bg-[#F8F9FA] z-40">
        <div className="relative">
          <i className="fa-solid fa-magnifying-glass absolute left-4 top-1/2 -translate-y-1/2 text-gray-400"></i>
          <input 
            type="text" 
            placeholder="Buscar platos..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            className="w-full bg-[#E9EDF1] py-3 pl-12 pr-4 rounded-xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20 transition-all"
          />
        </div>
      </div>

      {/* Tabs */}
      <div className="px-6 flex gap-6 overflow-x-auto no-scrollbar border-b border-gray-100 mb-4 pb-2">
        {Object.values(Category).map(cat => (
          <button 
            key={cat}
            onClick={() => setActiveTab(cat)}
            className={`whitespace-nowrap text-sm font-medium pb-2 transition-all relative ${activeTab === cat ? 'text-[#1A1A1A]' : 'text-gray-400'}`}
          >
            {cat}
            {activeTab === cat && (
              <div className="absolute bottom-0 left-0 right-0 h-[2px] bg-[#3B82F6]"></div>
            )}
          </button>
        ))}
      </div>

      {/* Product List */}
      <div className="px-6 flex flex-col gap-4 pb-10">
        {filteredProducts.map(product => (
          <div 
            key={product.id}
            className="bg-white rounded-3xl p-3 flex gap-4 shadow-sm border border-gray-50 hover:shadow-md transition-shadow"
            onClick={() => onProductClick(product)}
          >
            <div className="w-24 h-24 rounded-2xl overflow-hidden flex-shrink-0">
              <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
            </div>
            <div className="flex flex-col justify-between flex-1 py-1">
              <div>
                <h4 className="font-semibold text-[#1A1A1A]">{product.name}</h4>
                <p className="text-xs text-gray-400 mb-2">{product.description}</p>
                <p className="text-[#3B82F6] font-bold">RD${product.price}</p>
              </div>
              <div className="flex justify-end">
                <button 
                  onClick={(e) => {
                    e.stopPropagation();
                    onAddToCart(product);
                  }}
                  className="bg-[#3B82F6] text-white px-4 py-2 rounded-full text-[10px] font-bold flex items-center gap-2 hover:bg-[#2563EB] transition-colors"
                >
                  <i className="fa-solid fa-cart-plus"></i>
                  Agregar al carrito
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Menu;
