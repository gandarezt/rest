
import React from 'react';
import { PHILOSOPHY } from '../constants';

const AboutUs: React.FC = () => {
  return (
    <div className="flex flex-col animate-fadeIn">
      <div className="px-6 py-4">
        <div className="w-full h-56 rounded-3xl overflow-hidden shadow-lg mb-6">
          <img 
            src="https://images.unsplash.com/photo-1514933651103-005eec06c04b?auto=format&fit=crop&w=800&h=600" 
            alt="Restaurant Exterior" 
            className="w-full h-full object-cover"
          />
        </div>

        <h2 className="text-2xl font-bold mb-4">Nuestra Historia</h2>
        <p className="text-gray-600 text-sm leading-relaxed mb-8">
          Nuestro restaurante, establecido en 1995, se ha convertido en un referente local en comida rápida de calidad. Nos especializamos en ofrecer una deliciosa variedad de pizzas, hamburguesas y otros platillos rápidos, elaborados con ingredientes frescos y un toque único. Nuestro equipo comprometido y amigable trabalha para brindar un servicio rápido y eficiente, asegurando una experiencia agradable para cada cliente.
        </p>

        <h2 className="text-2xl font-bold mb-6">Nuestra Filosofía</h2>
        
        <div className="flex flex-col gap-4 pb-10">
          {PHILOSOPHY.map((item, idx) => (
            <div key={idx} className="bg-white p-4 rounded-3xl flex items-center gap-4 shadow-sm border border-gray-50">
              <div className="w-16 h-16 rounded-full overflow-hidden flex-shrink-0 border-2 border-[#3B82F6]">
                <img src={item.imageUrl} alt={item.title} className="w-full h-full object-cover" />
              </div>
              <div className="flex-1">
                <h4 className="font-bold text-lg leading-none mb-1">{item.title}</h4>
                <p className="text-gray-500 text-xs leading-tight">{item.description}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};

export default AboutUs;
