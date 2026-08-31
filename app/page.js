import ProductCard from "@/components/ProductCard";
import InfiniteProducts from "@/components/InfiniteProducts";

async function getFirstPage() {
  // First 8 for SSR (fast LCP); the client tail loads the rest on scroll.
  const res = await fetch(
    "https://dummyjson.com/products?limit=8&skip=0&select=id,title,price,thumbnail,rating,discountPercentage",
    { next: { revalidate: 3600 } }
  );
  if (!res.ok) throw new Error("Failed to fetch products");
  return res.json();
}

export default async function Home() {
  const { products, total } = await getFirstPage();

  return (
    <div className="mx-auto max-w-6xl px-4 py-10">
      <div className="mb-8">
        <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">
          Discover our collection
        </h1>
        <p className="mt-2 text-muted">{total} products handpicked for you.</p>
      </div>
      <div className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {/* First page is server-rendered; only AddToCart buttons hydrate. */}
        {products.map((product, i) => (
          <ProductCard key={product.id} product={product} priority={i < 4} />
        ))}
        <InfiniteProducts skip={products.length} total={total} />
      </div>
    </div>
  );
}
