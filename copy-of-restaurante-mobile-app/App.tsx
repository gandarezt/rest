
import React, { useState, useMemo } from 'react';
import { Page, Product, CartItem } from './types';
import Layout from './components/Layout';
import Home from './pages/Home';
import Menu from './pages/Menu';
import Contact from './pages/Contact';
import AboutUs from './pages/AboutUs';
import Cart from './pages/Cart';
import ProductDetail from './pages/ProductDetail';

const App: React.FC = () => {
  const [currentPage, setCurrentPage] = useState<Page>('home');
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
  const [cart, setCart] = useState<CartItem[]>([]);

  const cartCount = useMemo(() => cart.reduce((acc, item) => acc + item.quantity, 0), [cart]);

  const handleProductClick = (product: Product) => {
    setSelectedProduct(product);
    setCurrentPage('detail');
  };

  const addToCart = (product: Product, quantity: number = 1) => {
    setCart(prev => {
      const existing = prev.find(item => item.id === product.id);
      if (existing) {
        return prev.map(item => item.id === product.id ? { ...item, quantity: item.quantity + quantity } : item);
      }
      return [...prev, { ...product, quantity }];
    });
  };

  const removeFromCart = (productId: string) => {
    setCart(prev => prev.filter(item => item.id !== productId));
  };

  const updateQuantity = (productId: string, delta: number) => {
    setCart(prev => prev.map(item => {
      if (item.id === productId) {
        const newQty = Math.max(1, item.quantity + delta);
        return { ...item, quantity: newQty };
      }
      return item;
    }));
  };

  const renderPage = () => {
    switch (currentPage) {
      case 'home':
        return <Home />;
      case 'menu':
        return <Menu onProductClick={handleProductClick} onAddToCart={addToCart} />;
      case 'contact':
        return <Contact />;
      case 'about':
        return <AboutUs />;
      case 'cart':
        return <Cart cart={cart} updateQuantity={updateQuantity} removeFromCart={removeFromCart} />;
      case 'detail':
        return selectedProduct ? (
          <ProductDetail 
            product={selectedProduct} 
            onAddToCart={addToCart} 
            setCurrentPage={setCurrentPage} 
          />
        ) : <Menu onProductClick={handleProductClick} onAddToCart={addToCart} />;
      default:
        return <Home />;
    }
  };

  const getTitle = () => {
    switch (currentPage) {
      case 'home': return 'Restaurante El Bueno';
      case 'menu': return 'Restaurante El Bueno Menú';
      case 'contact': return 'Contacto';
      case 'about': return 'Sobre Nosotros';
      case 'cart': return 'Carrito de Compras';
      case 'detail': return 'Detalles del Producto';
      default: return 'Restaurante El Bueno';
    }
  };

  return (
    <Layout 
      currentPage={currentPage} 
      setCurrentPage={setCurrentPage} 
      title={getTitle()}
      showBack={currentPage === 'detail' || currentPage === 'cart'}
      cartCount={cartCount}
    >
      {renderPage()}
    </Layout>
  );
};

export default App;
