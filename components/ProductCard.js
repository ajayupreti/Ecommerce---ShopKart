import Link from "next/link";
import Image from "next/image";
import AddToCartButton from "@/components/AddToCartButton";

export default function ProductCard({ product, priority = false }) {
  const cartProduct = {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
  };

  const href = `/products/${product.id}`;

  return (
    <div
      className="group flex flex-col overflow-hidden rounded-2xl border border-border bg-card transition-all duration-200 hover:-translate-y-1 hover:shadow-xl hover:shadow-black/5"
      // Below-the-fold cards skip rendering work until near the viewport.
      style={priority ? undefined : { contentVisibility: "auto", containIntrinsicSize: "auto 340px" }}
    >
      {/* Image is inside the Link, so tapping the image navigates too. */}
      <Link
        href={href}
        aria-label={product.title}
        className="relative block aspect-square overflow-hidden bg-gradient-to-b from-foreground/[0.03] to-foreground/[0.06]"
      >
        <Image
          src={product.thumbnail}
          alt={product.title}
          fill
          sizes="(min-width: 1024px) 264px, (min-width: 640px) 33vw, 50vw"
          priority={priority}
          className="object-contain p-6 transition-transform duration-300 group-hover:scale-105"
        />
        {product.discountPercentage != null && (
          <span className="absolute left-3 top-3 rounded-full bg-rose-500/95 px-2 py-0.5 text-xs font-semibold text-white shadow-sm">
            -{Math.round(product.discountPercentage)}%
          </span>
        )}
      </Link>

      <div className="flex flex-1 flex-col p-4">
        <Link href={href}>
          <h2 className="line-clamp-2 text-sm font-medium leading-snug">
            {product.title}
          </h2>
        </Link>

        <div className="mt-2 flex items-center gap-1 text-xs text-muted">
          <span className="text-amber-500">★</span>
          <span>{product.rating}</span>
        </div>

        <div className="mt-auto flex items-center justify-between gap-2 pt-4">
          <span className="text-lg font-bold tracking-tight">
            ${product.price}
          </span>
          <AddToCartButton product={cartProduct} />
        </div>
      </div>
    </div>
  );
}
