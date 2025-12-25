
import { Category, Product } from './types';

export const THEME = {
  primary: '#3B82F6',
  secondary: '#00A61B', // WhatsApp Green
  background: '#F8F9FA',
  text: '#1A1A1A',
  muted: '#6B7280',
};

export const PRODUCTS: Product[] = [
  {
    id: '1',
    name: 'Hamburguesa',
    description: 'clásica',
    price: 350,
    category: Category.Platos,
    image: 'https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=400&h=300'
  },
  {
    id: '2',
    name: 'Hamburguesa Doble',
    description: 'Hamburguesa Doble dos jugosas hamburguesas de carne a la parrilla, queso cheddar derretido, cebolla, lechuga, tomate maduro y pepinillos, todo en un suave pan brioche.',
    price: 450,
    category: Category.Platos,
    image: 'https://images.unsplash.com/photo-1594212699903-ec8a3eca50f5?auto=format&fit=crop&w=400&h=300',
    isDouble: true
  },
  {
    id: '3',
    name: 'Pizza',
    description: 'clásica',
    price: 650,
    category: Category.Platos,
    image: 'https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=400&h=300'
  },
  {
    id: '4',
    name: 'Pizza Grande',
    description: 'clásica',
    price: 850,
    category: Category.Platos,
    image: 'https://images.unsplash.com/photo-1565299624946-b28f40a0ae38?auto=format&fit=crop&w=400&h=300'
  }
];

export const PHILOSOPHY = [
  {
    title: 'Calidad',
    description: 'Nos esforzamos por usar solo los ingredientes de la más alta calidad.',
    icon: 'fa-star',
    imageUrl: 'https://picsum.photos/id/102/100/100'
  },
  {
    title: 'Frescura',
    description: 'Nuestros productos son frescos y de origen local.',
    icon: 'fa-leaf',
    imageUrl: 'https://picsum.photos/id/10/100/100'
  },
  {
    title: 'Servicio',
    description: 'Ofrecemos un servicio amable y atento a cada cliente.',
    icon: 'fa-users',
    imageUrl: 'https://picsum.photos/id/1005/100/100'
  }
];
