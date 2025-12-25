
import React from 'react';

const Contact: React.FC = () => {
  return (
    <div className="flex flex-col p-6 animate-fadeIn">
      <h2 className="text-2xl font-bold mb-6">Contáctanos</h2>

      <div className="flex flex-col gap-5 mb-8">
        <div>
          <label className="block text-sm font-medium mb-2">Nombre</label>
          <input 
            type="text" 
            placeholder="introduce tu nombre"
            className="w-full bg-[#E9EDF1] p-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Correo Electrónico</label>
          <input 
            type="email" 
            placeholder="introduce tu correo"
            className="w-full bg-[#E9EDF1] p-4 rounded-2xl text-sm focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-2">Mensaje</label>
          <textarea 
            placeholder="Escribe tu mensaje"
            className="w-full bg-[#E9EDF1] p-4 rounded-2xl text-sm h-32 focus:outline-none focus:ring-2 focus:ring-[#3B82F6]/20"
          ></textarea>
        </div>

        <button className="w-full bg-[#3B82F6] text-white py-4 rounded-3xl font-bold flex items-center justify-center gap-3 shadow-lg shadow-blue-100 active:scale-95 transition-transform mt-2">
          <i className="fa-solid fa-paper-plane"></i>
          Enviar
        </button>
      </div>

      <div className="flex flex-col gap-6">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#E9EDF1] rounded-xl flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-location-dot text-gray-600"></i>
          </div>
          <div>
            <h4 className="font-bold text-sm">Nuestra Dirección</h4>
            <p className="text-gray-500 text-xs">Santiago, República Dominicana</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#E9EDF1] rounded-xl flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-phone text-gray-600"></i>
          </div>
          <div>
            <h4 className="font-bold text-sm">Llámanos</h4>
            <p className="text-gray-500 text-xs">+1 809-577-7289</p>
          </div>
        </div>

        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-[#E9EDF1] rounded-xl flex items-center justify-center flex-shrink-0">
            <i className="fa-solid fa-envelope text-gray-600"></i>
          </div>
          <div>
            <h4 className="font-bold text-sm">Envíanos un Email</h4>
            <p className="text-gray-500 text-xs">info@restaurantebueno.com</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Contact;
