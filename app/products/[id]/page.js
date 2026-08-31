import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import AddToCartButton from "@/components/AddToCartButton";
import GoToCartLink from "@/components/GoToCartLink";

async function getProduct(id) {
  const res = await fetch(`https://dummyjson.com/products/${id}`, {
    next: { revalidate: 3600 },
  });
  if (res.status === 404) return null;
  if (!res.ok) throw new Error("Failed to load product");
  return res.json();
}

export default async function ProductPage({ params }) {
  const { id } = await params;
  const product = await getProduct(id);

  if (!product || !product.id) notFound();

  const cartProduct = {
    id: product.id,
    title: product.title,
    price: product.price,
    thumbnail: product.thumbnail,
  };

  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <Link
        href="/"
        className="mb-6 inline-flex items-center gap-1 text-sm text-muted transition-colors hover:text-foreground"
      >
        ← Back
      </Link>

      <div className="grid gap-10 md:grid-cols-2">
        <div className="flex items-center justify-center rounded-2xl border border-border bg-gradient-to-b from-foreground/[0.03] to-foreground/[0.06] p-8">
          <Image
            src={product.thumbnail}
            alt={product.title}
            width={500}
            height={500}
            priority
            sizes="(min-width: 768px) 40vw, 90vw"
            className="h-auto max-h-96 w-full object-contain"
          />
        </div>

        <div className="flex flex-col">
          <h1 className="text-3xl font-bold tracking-tight">{product.title}</h1>

          <div className="mt-3 flex flex-wrap items-center gap-3">
            <span className="text-3xl font-bold tracking-tight">
              ${product.price}
            </span>
            <span className="rounded-full bg-emerald-500/10 px-2.5 py-1 text-sm font-semibold text-emerald-600 dark:text-emerald-400">
              {product.discountPercentage}% off
            </span>
            <span className="flex items-center gap-1 rounded-full bg-amber-500/10 px-2.5 py-1 text-sm font-medium text-amber-600 dark:text-amber-400">
              ★ {product.rating}
            </span>
          </div>

          <p className="mt-5 leading-relaxed text-muted">
            {product.description}
          </p>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <AddToCartButton product={cartProduct} />
            <GoToCartLink productId={product.id} />
          </div>
        </div>
      </div>
    </div>
  );
}
