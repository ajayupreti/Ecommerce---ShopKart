# ecommerce-app

A small e-commerce demo built with Next.js (App Router) and JavaScript. Product data comes from [dummyjson.com](https://dummyjson.com).

## Running locally

```bash
npm install
npm run dev
```

Then open [http://localhost:3000](http://localhost:3000).


To build for production: `npm run build` then `npm start`.


<img width="1512" height="857" alt="Screenshot 2026-08-31 at 1 38 12 PM" src="https://github.com/user-attachments/assets/54cd9cb8-41d0-4626-bf1a-d27b9a9e2919" />
<img width="1512" height="857" alt="Screenshot 2026-08-31 at 1 38 04 PM" src="https://github.com/user-attachments/assets/9713c67c-afc6-4ca8-9889-51fe20a44af9" />
<img width="1512" height="857" alt="Screenshot 2026-08-31 at 1 36 44 PM" src="https://github.com/user-attachments/assets/c8c7aee4-0ed4-478c-b944-2f53c35e5fd2" />



## Thought process & trade-offs

- **App Router + server components for data fetching.** The home and detail pages are
  server components that `fetch` directly from the API. Data is fetched on the server, so no
  client-side loading spinners or extra state, and no API keys leak to the browser.
- **React Context + localStorage for cart state.** The cart is the only truly client-side,
  cross-page state, so a single `CartContext` covers it. localStorage persists it across
  refreshes. I skipped **Zustand** (or Redux) on purpose — for one small slice of state it
  would be extra dependency and boilerplate for no real gain; Context is built in and enough
  here. Storage access is guarded to run only in `useEffect` so SSR never touches `window`.
- **Tailwind for speed.** Utility classes let me style inline without maintaining separate
  CSS files, which kept iteration fast.
- **Plain UI on purpose.** The brief emphasized architecture over pixel-perfection, so the
  styling is deliberately minimal and functional rather than polished.

## Known limitations

- No pagination or search — the home page shows the first batch of products from the API.
- Cart quantity is **increment-only** from the cards/detail page; there's no quantity
  editor in the cart (only add and remove-line).
- No automated tests.
- Minimal error handling — failed fetches show a simple message; no retries or granular states.
- No checkout flow; the cart is the end of the journey.
