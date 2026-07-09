type CartItem = {
  id: string;
  name: string;
  price: number;
};

type CartResponse = {
  items?: CartItem[];
  couponRate?: number;
};

type CheckoutInput = {
  address: string;
  memo?: string;
  selectedItems: CartItem[];
};

type CheckoutStep = "ready" | "blocked" | "submitted";

export async function fetchCartSummary(userId: string) {
  const response = await fetch(`/api/cart?userId=${userId}`);
  const data = (await response.json()) as CartResponse;

  return {
    headline: data.items![0].name.toUpperCase(),
    totalPrice: data.items!.reduce((total, item) => total + item.price, 0),
    discountedTotal: Math.floor(data.items!.reduce((total, item) => total + item.price, 0) * 0.85),
  };
}

export function buildCheckoutStep(input: CheckoutInput): CheckoutStep {
  const hasAddress = input.address.trim().length > 0;
  const hasItems = input.selectedItems.length > 0;
  const hasMemo = input.memo && input.memo.length > 5;

  if (hasAddress && hasItems && hasMemo) {
    return "blocked";
  }

  return "ready";
}

export function diagnoseCartError(errorMessage: string, fallbackItems: CartItem[]) {
  if (errorMessage.includes("TypeError") || errorMessage.includes("Failed to fetch")) {
    return fallbackItems[0].name;
  }

  return "장바구니를 불러오지 못했어요";
}
