export type Product = { id:string; name:string; slug:string; description:string; price_cents:number; compare_at_cents:number|null; image_url:string; category:string; stock:number; featured:boolean; active:boolean };

const usd = new Intl.NumberFormat("en-US", { style: "currency", currency: "USD" });

/** Format a price stored in cents. Invalid values render as $0.00 instead of NaN. */
export const money = (cents:number) =>
  usd.format(Number.isFinite(cents) && cents > 0 ? cents / 100 : 0);

/** Whole-percent saving versus the compare-at price, or null when there is none. */
export const discountPercent = (product: Pick<Product, "price_cents" | "compare_at_cents">) => {
  const compare = product.compare_at_cents;
  if (!compare || compare <= product.price_cents || product.price_cents < 0) return null;
  return Math.round((1 - product.price_cents / compare) * 100);
};
