export default function Loading() {
  return (
    <div className="mx-auto max-w-5xl px-4 py-10">
      <div className="skeleton mb-6 h-4 w-16 rounded" />
      <div className="grid gap-10 md:grid-cols-2">
        <div className="skeleton aspect-square rounded-2xl" />
        <div className="flex flex-col gap-4">
          <div className="skeleton h-8 w-3/4 rounded-lg" />
          <div className="flex gap-3">
            <div className="skeleton h-8 w-24 rounded-full" />
            <div className="skeleton h-8 w-20 rounded-full" />
          </div>
          <div className="mt-2 space-y-2">
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-full rounded" />
            <div className="skeleton h-4 w-2/3 rounded" />
          </div>
          <div className="skeleton mt-4 h-11 w-40 rounded-lg" />
        </div>
      </div>
    </div>
  );
}
