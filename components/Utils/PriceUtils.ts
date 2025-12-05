export function formatCurrency(value: number) {
  const formatted = value.toLocaleString('vi-VN');
  return `${formatted} ₫`;
}
