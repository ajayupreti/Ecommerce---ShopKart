"use client";

import Link from "next/link";
import Image from "next/image";
import { useCart } from "@/context/CartContext";

export default function CartPage() {
  const { items, totalCount, totalPrice, removeFromCart, incrementItem, decrementItem } =
    useCart();

  if (items.length === 0) {
    return (
      <div className="mx-auto max-w-md px-4 py-24 text-center">
        <div className="mx-auto mb-4 grid h-16 w-16 place-items-center rounded-full bg-foreground/5 text-3xl">
          🛒
        </div>
        <h1 className="text-xl font-semibold">Your cart is empty</h1>
        <p className="mt-1 text-muted">Add some products to get started.</p>
        <Link
          href="/"
          className="mt-6 inline-flex rounded-lg bg-accent px-5 py-2.5 text-sm font-semibold text-accent-foreground transition-all hover:bg-accent-hover active:scale-95"
        >
          Continue shopping
        </Link>
      </div>
    );
  }

  return (
    <div className="mx-auto max-w-2xl px-4 py-10">
      <h1 className="mb-6 text-2xl font-bold tracking-tight">Your Cart</h1>

      <ul className="space-y-3">
        {items.map((item) => (
          <li
            key={item.id}
            className="flex items-center gap-4 rounded-2xl border border-border bg-card p-3"
          >
            <div className="grid h-16 w-16 shrink-0 place-items-center overflow-hidden rounded-xl bg-foreground/[0.04]">
              <Image
                src={item.thumbnail}
                alt={item.title}
                width={64}
                height={64}
                className="h-full w-full object-contain p-1"
              />
            </div>
            <div className="min-w-0 flex-1">
              <h2 className="truncate text-sm font-medium">{item.title}</h2>
              <p className="mt-0.5 text-sm text-muted">${item.price} each</p>

              <div className="mt-2 inline-flex items-center rounded-lg border border-border">
                <button
                  type="button"
                  onClick={() => decrementItem(item.id)}
                  aria-label="Decrease quantity"
                  className="grid h-8 w-8 place-items-center rounded-l-lg text-lg leading-none transition-colors hover:bg-foreground/5"
                >
                  −
                </button>
                <span className="w-8 text-center text-sm font-semibold tabular-nums">
                  {item.quantity}
                </span>
                <button
                  type="button"
                  onClick={() => incrementItem(item.id)}
                  aria-label="Increase quantity"
                  className="grid h-8 w-8 place-items-center rounded-r-lg text-lg leading-none transition-colors hover:bg-foreground/5"
                >
                  +
                </button>
              </div>
            </div>

            <div className="flex flex-col items-end gap-2">
              <span className="text-sm font-semibold">
                ${(item.price * item.quantity).toFixed(2)}
              </span>
              <button
                type="button"
                onClick={() => removeFromCart(item.id)}
                className="rounded-lg px-2 py-1 text-xs font-medium text-rose-600 transition-colors hover:bg-rose-500/10"
              >
                Remove
              </button>
            </div>
          </li>
        ))}
      </ul>

      <div className="mt-6 rounded-2xl border border-border bg-card p-5">
        <div className="flex items-center justify-between text-sm text-muted">
          <span>
            {totalCount} item{totalCount === 1 ? "" : "s"}
          </span>
          <span>Subtotal</span>
        </div>
        <div className="mt-1 flex items-center justify-between">
          <span className="text-sm text-muted">Total</span>
          <span className="text-2xl font-bold tracking-tight">
            ${totalPrice.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
