"use client";

import { useCart } from "@/context/CartContext";

export default function AddToCartButton({ product, className }) {
  const { items, addToCart, incrementItem, decrementItem } = useCart();
  const inCart = items.find((item) => item.id === product.id);

  function stop(e) {
    // Card may wrap this in a Link; keep clicks from navigating.
    e.preventDefault();
    e.stopPropagation();
  }

  // Already in cart → show a quantity stepper instead of the add button.
  if (inCart) {
    return (
      <div
        className={`${className ?? ""} inline-flex items-center rounded-lg bg-accent text-accent-foreground shadow-sm`.trim()}
      >
        <button
          type="button"
          onClick={(e) => {
            stop(e);
            decrementItem(product.id);
          }}
          aria-label="Decrease quantity"
          className="grid h-10 w-10 place-items-center rounded-l-lg text-lg leading-none transition-colors hover:bg-white/15 active:scale-95"
        >
          −
        </button>
        <span className="w-8 text-center text-sm font-bold tabular-nums">
          {inCart.quantity}
        </span>
        <button
          type="button"
          onClick={(e) => {
            stop(e);
            incrementItem(product.id);
          }}
          aria-label="Increase quantity"
          className="grid h-10 w-10 place-items-center rounded-r-lg text-lg leading-none transition-colors hover:bg-white/15 active:scale-95"
        >
          +
        </button>
      </div>
    );
  }

  return (
    <button
      type="button"
      onClick={(e) => {
        stop(e);
        addToCart(product);
      }}
      className={
        `${className ?? ""} inline-flex items-center justify-center gap-1.5 rounded-lg px-4 py-2.5 text-sm font-semibold ` +
        "bg-accent text-accent-foreground shadow-sm transition-all duration-150 hover:bg-accent-hover hover:shadow-md active:scale-95 " +
        "focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-accent focus-visible:ring-offset-background"
      }
    >
      Add to Cart
    </button>
  );
}
