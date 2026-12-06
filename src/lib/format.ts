export function formatETB(amount: number): string {
  return `ETB ${amount.toLocaleString("en-US", { maximumFractionDigits: 0 })}`;
}

export function generateOrderCode(): string {
  const n = Math.floor(1000 + Math.random() * 9000);
  return `GRX-${n}`;
}
