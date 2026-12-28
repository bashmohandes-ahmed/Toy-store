"use client";
import { useEffect, useRef, useState } from "react";
import { ShoppingBag, Check } from "lucide-react";
import { addToCart, parseCart } from "@/lib/cart";

type P = { id: string; name: string; slug: string; price_cents: number; image_url: string };

export default function AddToCart({ product, disabled = false }: { product: P; disabled?: boolean }) {
  const [added, setAdded] = useState(false);
  const timer = useRef<ReturnType<typeof setTimeout> | null>(null);

  useEffect(() => () => {
    if (timer.current) clearTimeout(timer.current);
  }, []);

  function add() {
    try {
      const cart = addToCart(parseCart(localStorage.getItem("toy-cart")), product);
      localStorage.setItem("toy-cart", JSON.stringify(cart));
    } catch {
      // Storage unavailable (private mode / quota): still tell the header.
    }
    setAdded(true);
    window.dispatchEvent(new Event("cart-updated"));
    if (timer.current) clearTimeout(timer.current);
    timer.current = setTimeout(() => setAdded(false), 1800);
  }

  return (
    <button onClick={add} disabled={disabled} className="btn btn-primary add-cart" aria-live="polite">
      {added ? (
        <>
          <Check /> Added to bag
        </>
      ) : (
        <>
          <ShoppingBag /> Add to bag
        </>
      )}
    </button>
  );
}
