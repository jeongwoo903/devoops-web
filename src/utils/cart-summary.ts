import { formatPrice } from './format-price';

interface CartItem {
  name: string;
  price: number;
  quantity: number;
}

export async function fetchCart(userId: string): Promise<CartItem[]> {
  const res = await fetch(`/api/cart?user=${userId}`);
  const data = await res.json();
  return data.items;
}

export function cartHeadline(items: CartItem[]): string {
  const first = items[0].name;
  return `${first} 외 ${items.length - 1}건`;
}

export function averagePrice(items: CartItem[]): string {
  const total = items.reduce((sum, i) => sum + i.price * i.quantity, 0);
  return formatPrice(Math.round(total / items.length));
}
