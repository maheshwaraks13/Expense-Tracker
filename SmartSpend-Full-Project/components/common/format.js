export const money = (value) => {
  let currency = "INR";
  if (typeof window !== "undefined") currency = localStorage.getItem("smartspend-currency") || "INR";
  return new Intl.NumberFormat("en-IN", { style: "currency", currency, maximumFractionDigits: 2 }).format(Number(value) || 0);
};
