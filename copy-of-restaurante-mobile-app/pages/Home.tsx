
import React from 'react';

const Home: React.FC = () => {
  return (
    <div className="flex flex-col animate-fadeIn">
      <div className="px-6 py-4">
        {/* Hero Section */}
        <div className="relative w-full h-56 rounded-3xl overflow-hidden shadow-lg mb-6">
          <img 
            src="https://images.unsplash.com/photo-1544025162-d76694265947?auto=format&fit=crop&w=800&h=600" 
            alt="Hero Burger" 
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/30 flex flex-col justify-end p-6">
            <h2 className="text-white text-2xl font-bold">Bienvenido</h2>
            <p className="text-white/90 text-sm">Descubre nuestro menú</p>
          </div>
        </div>

        <h3 className="text-xl font-bold mb-4">Bienvenidos a Restaurante El Sabor</h3>
        <p className="text-[#6B7280] text-sm leading-relaxed mb-8">
          En Restaurante El Sabor, te invitamos a disfrutar de una experiencia culinaria única que combina tradición y creatividad. Nuestro menú está lleno de sabores auténticos, preparados con ingredientes frescos y de la mejor calidad.
        </p>

        <h3 className="text-xl font-bold mb-4">Encuéntranos</h3>
        <div className="w-full h-56 rounded-3xl overflow-hidden shadow-sm border border-gray-100">
          <img 
            src="https://images.unsplash.com/photo-1526778548025-fa2f459cd5c1?auto=format&fit=crop&w=800&h=400&q=80" 
            alt="Map Santiago" 
            className="w-full h-full object-cover opacity-80"
          />
          <div className="bg-white/90 p-3 text-center text-xs font-medium text-gray-500">
            Santiago de los Caballeros, República Dominicana
          </div>
        </div>
      </div>
    </div>
  );
};

export default Home;
