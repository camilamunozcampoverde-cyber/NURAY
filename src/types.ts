
export interface MenuItem {
  Elemento: string;
  Precio: string | number;
  Descripción?: string;
  Image?: string;
  Categoría?: string;
}

export interface CartItem {
  name: string;
  qty: number;
  price: number;
  img: string;
}

export type MenuData = Record<string, MenuItem[]>;
