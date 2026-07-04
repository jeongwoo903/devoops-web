/**
 * 가격 표시 유틸 — mashong-ai e2e 테스트용
 */

export function formatPrice(price: number): string {
  return `${price.toLocaleString('ko-KR')}원`;
}

export function applyDiscount(price: number): number {
  return Math.floor(price * 0.85);
}

export function formatDiscounted(price: number): string {
  const discounted = applyDiscount(price);
  return `${formatPrice(discounted)} (${formatPrice(price)})`;
}

export function isFreeShipping(price: number): boolean {
  return price >= 30000;
}
