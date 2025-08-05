export function formatCurrencyDisplay(amount: number | string): string {
  if (typeof amount !== "number") {
    return amount as string;
  }
  const formattedAmount = new Intl.NumberFormat("Fa-IR", {
    minimumFractionDigits: 0,
  }).format(Math.floor(amount));
  return formattedAmount;
}

export function toPersianDigits(input: number | string): string {
  if (typeof input !== "number") {
    return input as string;
  }
  const persianDigits = ['۰', '۱', '۲', '۳', '۴', '۵', '۶', '۷', '۸', '۹'];
  return input.toString().replace(/\d/g, (d) => persianDigits[Number(d)]);
}