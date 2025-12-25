
import React, { useMemo } from 'react';
import { CartItem } from '../types';

interface CartProps {
  cart: CartItem[];
  updateQuantity: (id: string, delta: number) => void;
  removeFromCart: (id: string) => void;
}

const Cart: React.FC<CartProps> = ({ cart, updateQuantity, removeFromCart }) => {
  const deliveryFee = 50;
  
  const subtotal = useMemo(() => {
    return cart.reduce((acc, item) => acc + (item.price * item.quantity), 0);
  }, [cart]);

  const total = subtotal + (cart.length > 0 ? deliveryFee : 0);

  const handleWhatsAppOrder = () => {
    const orderText = cart.map(item => `${item.quantity}x ${item.name} (RD$${item.price})`).join('%0A');
    const message = `Hola Restaurante El Bueno! Quisiera realizar el siguiente pedido:%0A%0A${orderText}%0A%0ATotal: RD$${total}%0A%0AGracias!`;
    window.open(`https://wa.me/18095551234?text=${message}`, '_blank');
  };

  return (
    <div className="flex flex-col p-6 animate-fadeIn">
      <h2 className="text-xl font-bold mb-6">Tu Pedido</h2>

      <div className="flex flex-col gap-4 mb-8">
        {cart.length === 0 ? (
          <div className="text-center py-10 text-gray-400">
            <i className="fa-solid fa-cart-arrow-down text-4xl mb-3"></i>
            <p>Tu carrito está vacío</p>
          </div>
        ) : (
          <>
            {cart.map(item => (
              <div key={item.id} className="bg-white p-3 rounded-2xl flex items-center gap-4 shadow-sm relative">
                <div className="w-16 h-16 rounded-xl overflow-hidden flex-shrink-0">
                  <img src={item.image} alt={item.name} className="w-full h-full object-cover" />
                </div>
                <div className="flex-1">
                  <h4 className="font-semibold text-sm">{item.name}</h4>
                  <p className="text-[#3B82F6] font-bold text-sm">RD${item.price}</p>
                </div>
                <div className="flex items-center gap-4 bg-gray-50 p-1 rounded-full">
                  <button 
                    onClick={() => updateQuantity(item.id, -1)}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs shadow-sm"
                  >
                    <i className="fa-solid fa-minus"></i>
                  </button>
                  <span className="font-bold text-sm">{item.quantity}</span>
                  <button 
                    onClick={() => updateQuantity(item.id, 1)}
                    className="w-8 h-8 rounded-full bg-white flex items-center justify-center text-xs shadow-sm"
                  >
                    <i className="fa-solid fa-plus"></i>
                  </button>
                </div>
                <button 
                   onClick={() => removeFromCart(item.id)}
                   className="absolute -top-2 -right-2 bg-red-50 w-6 h-6 rounded-full flex items-center justify-center text-red-400 text-[10px]"
                >
                  <i className="fa-solid fa-x"></i>
                </button>
              </div>
            ))}
            <div className="bg-white p-4 rounded-2xl flex items-center gap-4 shadow-sm">
              <div className="w-12 h-12 bg-blue-100 rounded-xl flex items-center justify-center flex-shrink-0">
                <i className="fa-solid fa-motorcycle text-[#3B82F6]"></i>
              </div>
              <div className="flex-1">
                <h4 className="font-semibold text-sm">Delivery</h4>
                <p className="text-[#3B82F6] font-bold text-sm">RD$50</p>
              </div>
            </div>
          </>
        )}
      </div>

      {cart.length > 0 && (
        <>
          <div className="bg-white p-6 rounded-2xl flex items-center justify-between shadow-sm mb-8">
            <span className="text-lg font-medium">Total</span>
            <span className="text-xl font-bold text-[#3B82F6]">RD${total.toLocaleString()}</span>
          </div>

          <div className="mb-6">
            <label className="block text-sm font-semibold mb-2">Dirección de envío</label>
            <input 
              type="text" 
              placeholder="Tu dirección..."
              className="w-full bg-white p-4 rounded-2xl border-none shadow-sm text-sm focus:ring-1 focus:ring-[#3B82F6]"
            />
          </div>

          <div className="mb-8">
            <label className="block text-sm font-semibold mb-2">Instrucciones o comentarios</label>
            <textarea 
              placeholder="Sin cebolla, por favor"
              className="w-full bg-white p-4 rounded-2xl border-none shadow-sm text-sm focus:ring-1 focus:ring-[#3B82F6] h-24"
            ></textarea>
          </div>

          <button 
            onClick={handleWhatsAppOrder}
            className="w-full bg-[#00A61B] text-white py-4 rounded-full font-bold flex items-center justify-center gap-3 shadow-lg shadow-green-100 active:scale-95 transition-transform"
          >
            <i className="fa-brands fa-whatsapp text-2xl"></i>
            Ordenar por WhatsApp
          </button>
        </>
      )}
    </div>
  );
};

export default Cart;
