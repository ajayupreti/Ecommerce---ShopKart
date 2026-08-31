import Link from "next/link";

export default function NotFound() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 text-center">
      <p className="text-red-600">Product not found.</p>
      <Link href="/" className="mt-4 inline-block text-sm underline">
        Back to products
      </Link>
    </div>
  );
}
