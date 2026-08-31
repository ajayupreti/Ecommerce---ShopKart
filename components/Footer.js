export default function Footer() {
  return (
    <footer className="mt-auto border-t border-border">
      <div className="mx-auto flex max-w-6xl flex-col items-center gap-2 px-4 py-8 text-center sm:flex-row sm:justify-between sm:text-left">
        <p className="text-sm font-semibold tracking-tight">
          ShopKart
          <span className="ml-2 font-normal text-muted">
            — priced right, shipped light.
          </span>
        </p>
        <p className="text-xs text-muted">
          Built with Next.js · Demo data via dummyjson · © {new Date().getFullYear()}
        </p>
      </div>
    </footer>
  );
}
