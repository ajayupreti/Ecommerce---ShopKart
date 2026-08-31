"use client";

import Link from "next/link";
import { useCart } from "@/context/CartContext";

// Shows a "Go to Cart" link only once this product is in the cart.
export default function GoToCartLink({ productId }) {
  const { items } = useCart();
  const inCart = items.find((item) => item.id === productId);

  if (!inCart) return null;

  return (
    <Link
      href="/cart"
      className="inline-flex items-center gap-1.5 rounded-lg border border-border px-4 py-2.5 text-sm font-semibold text-foreground transition-colors hover:bg-foreground/5"
    >
      Go to Cart
      <span aria-hidden="true">→</span>
    </Link>
  );
}
