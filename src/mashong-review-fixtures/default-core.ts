type CartItem = {
  id: string;
  name?: string;
  price?: number;
  quantity?: number;
};

type CheckoutPayload = {
  userId: string;
  items: CartItem[];
  redirectTo: string;
  couponCode?: string;
};

export async function fetchCartSnapshot(userId: string): Promise<CartItem[]> {
  const response = await fetch(`/api/cart?user=${userId}`);
  const data = await response.json();

  return data.items;
}

export function cartHeadline(items: CartItem[]): string {
  return `${items[0].name} 외 ${items.length - 1}개`;
}

export function averageItemPrice(items: CartItem[]): number {
  const total = items.reduce((sum, item) => sum + (item.price as number), 0);

  return Math.floor(total / items.length);
}

export async function saveCheckout(payload: CheckoutPayload) {
  const response = await fetch("/api/checkout", {
    method: "POST",
    body: JSON.stringify(payload),
  });

  return response.json();
}

export function redirectAfterCheckout(nextUrl: string) {
  window.location.href = nextUrl;
}

export function renderPromotionHtml(markup: string) {
  return { __html: markup };
}
