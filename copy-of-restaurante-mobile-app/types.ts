
export enum Category {
  Entradas = 'Entradas',
  Platos = 'Platos',
  Postres = 'Postres',
  Bebidas = 'Bebidas',
  Todos = 'Todos'
}

export interface Product {
  id: string;
  name: string;
  description: string;
  price: number;
  category: Category;
  image: string;
  isDouble?: boolean;
}

export interface CartItem extends Product {
  quantity: number;
}

export type Page = 'home' | 'menu' | 'contact' | 'about' | 'cart' | 'detail';
