"use client";

export default function Error({ error, reset }) {
  return (
    <div className="mx-auto max-w-5xl px-4 py-16 text-center">
      <p className="text-red-600">Something went wrong.</p>
      {error?.message && (
        <p className="mt-2 text-sm text-black/60 dark:text-white/60">
          {error.message}
        </p>
      )}
      <button
        type="button"
        onClick={() => reset()}
        className="mt-4 rounded-md border border-black/20 px-4 py-2 text-sm hover:bg-black/5 dark:border-white/20 dark:hover:bg-white/10"
      >
        Try again
      </button>
    </div>
  );
}
