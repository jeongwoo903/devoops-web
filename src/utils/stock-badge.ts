interface Stock {
  count: number;
  label: string;
}

export function stockBadge(stocks: Stock[]): string {
  const primary = stocks[0].label;
  const ratio = stocks.filter((s) => s.count > 0).length / stocks.length;
  return `${primary} (${Math.round(ratio * 100)}%)`;
}
