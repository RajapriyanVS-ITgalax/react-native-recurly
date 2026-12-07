export const formatCurrency = (value: number, currency = "USD"): string => {
  try {
    return new Intl.NumberFormat("en-US", {
      style: "currency",
      currency,
      minimumFractionDigits: 2,
      maximumFractionDigits: 2,
    }).format(value);
  } catch {
    // Invalid currency code or no Intl support: fall back to plain USD-style output
    const amount = Number.isFinite(value) ? value : 0;
    const [whole, decimals] = Math.abs(amount).toFixed(2).split(".");
    const grouped = whole.replace(/\B(?=(\d{3})+(?!\d))/g, ",");

    return `${amount < 0 ? "-" : ""}$${grouped}.${decimals}`;
  }
};
