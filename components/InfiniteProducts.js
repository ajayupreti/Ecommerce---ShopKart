"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import ProductCard from "@/components/ProductCard";
import ProductCardSkeleton from "@/components/ProductCardSkeleton";

const PAGE = 8;
const FIELDS = "id,title,price,thumbnail,rating,discountPercentage";

// Renders only the products AFTER the server-rendered first page, as grid
// siblings. Keeps the initial cards out of the client bundle (less hydration).
export default function InfiniteProducts({ skip, total }) {
  const [items, setItems] = useState([]);
  const [loading, setLoading] = useState(false);
  const [visible, setVisible] = useState(false);
  const sentinel = useRef(null);

  const loaded = skip + items.length;
  const done = loaded >= total;

  const loadMore = useCallback(async () => {
    setLoading(true);
    try {
      const res = await fetch(
        `https://dummyjson.com/products?limit=${PAGE}&skip=${loaded}&select=${FIELDS}`
      );
      const data = await res.json();
      setItems((prev) => [...prev, ...data.products]);
    } catch {
      // Keep the list as-is; a later scroll re-triggers the load.
    } finally {
      setLoading(false);
    }
  }, [loaded]);

  useEffect(() => {
    const el = sentinel.current;
    if (!el) return;
    const observer = new IntersectionObserver(
      (entries) => setVisible(entries[0].isIntersecting),
      { rootMargin: "400px" }
    );
    observer.observe(el);
    return () => observer.disconnect();
  }, [done]);

  useEffect(() => {
    // Intentional reactive load: shows skeletons and re-checks after each page
    // until the sentinel leaves view or the list is complete.
    // eslint-disable-next-line react-hooks/set-state-in-effect
    if (visible && !loading && !done) loadMore();
  }, [visible, loading, done, loadMore]);

  return (
    <>
      {items.map((product) => (
        <ProductCard key={product.id} product={product} />
      ))}
      {loading &&
        Array.from({ length: PAGE }).map((_, i) => (
          <ProductCardSkeleton key={`skeleton-${i}`} />
        ))}
      {!done && (
        <div
          ref={sentinel}
          className="col-span-full h-px w-full"
          aria-hidden="true"
        />
      )}
    </>
  );
}
