
import React, { useState } from 'react';
import { Product, Page } from '../types';

interface ProductDetailProps {
  product: Product;
  onAddToCart: (product: Product, quantity: number) => void;
  setCurrentPage: (page: Page) => void;
}

const ProductDetail: React.FC<ProductDetailProps> = ({ product, onAddToCart, setCurrentPage }) => {
  const [quantity, setQuantity] = useState(1);

  const handleAdd = () => {
    onAddToCart(product, quantity);
    setCurrentPage('cart');
  };

  return (
    <div className="flex flex-col p-6 animate-fadeIn">
      <h2 className="text-2xl font-bold mb-4">{product.name}</h2>
      
      <div className="w-full aspect-[4/3] rounded-3xl overflow-hidden mb-6 shadow-md">
        <img src={product.image} alt={product.name} className="w-full h-full object-cover" />
      </div>

      <p className="text-gray-600 text-sm leading-relaxed mb-8">
        {product.description}
      </p>

      <div className="flex items-center justify-between mb-8">
        <h3 className="text-xl font-bold">Precio <span className="text-[#3B82F6] ml-2">RD${product.price}</span></h3>
      </div>

      <div className="flex items-center justify-between mb-8 px-2">
        <span className="font-medium text-gray-700">Cantidad</span>
        <div className="flex items-center gap-6">
          <button 
            onClick={() => setQuantity(prev => Math.max(1, prev - 1))}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500"
          >
            <i className="fa-solid fa-minus"></i>
          </button>
          <span className="font-bold text-lg">{quantity}</span>
          <button 
            onClick={() => setQuantity(prev => prev + 1)}
            className="w-10 h-10 rounded-full bg-gray-100 flex items-center justify-center text-gray-500"
          >
            <i className="fa-solid fa-plus"></i>
          </button>
        </div>
      </div>

      <div className="flex flex-col gap-4">
        <button 
          onClick={handleAdd}
          className="w-full bg-[#3B82F6] text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-blue-100 active:scale-95 transition-transform"
        >
          <i className="fa-solid fa-cart-shopping"></i>
          Añadir al Carrito
        </button>

        <button 
          className="w-full bg-[#00A61B] text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-green-100 active:scale-95 transition-transform"
        >
          <i className="fa-brands fa-whatsapp text-2xl"></i>
          Ordenar por WhatsApp
        </button>
      </div>
    </div>
  );
};

export default ProductDetail;
