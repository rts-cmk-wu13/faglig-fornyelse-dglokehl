# Webshop (Next.js + Tailwind)

Quick scaffold for a demo webshop using Next.js (app router), Tailwind, zod and dummyjson.

Install:

```bash
cd /Users/mothgarden/web/faglig-fornyelse-dglokehl
npm install
npm run dev
```

Pages:
- `/` front page
- `/shop` product listing with filters
- `/product/[id]` product details
- `/cart` shopping cart
- `/checkout` checkout form

Notes:
- Uses `dummyjson.com` for product data.
- Cart state persists in `localStorage`.
