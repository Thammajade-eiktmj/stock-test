export interface Product {
  id: number;
  code: string;
  name: string;
  price: number;
  quantity: number;
}

export interface CartItem {
  productId: number;
  code: string;
  name: string;
  price: number;
  quantity: number;
  maxStock: number;
}

export interface CheckoutResult {
  success: boolean;
  message: string;
  total: number;
  items: {
    productId: number;
    code: string;
    name: string;
    price: number;
    quantity: number;
    subtotal: number;
  }[];
}
