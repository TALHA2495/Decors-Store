# Decors Store — N&N International

A single-page home-décor storefront built with **Next.js 16 (App Router)**, TypeScript, Tailwind CSS, and shadcn/ui — with client-side search, category filtering, price sorting, and a cart drawer.

## Getting started

```bash
pnpm install
pnpm dev        # http://localhost:3000
```

Production:

```bash
pnpm build
pnpm start
```

## Notes

- **Vendored Next.js:** `package.json` pins `next` to `file:./vendor/next-16.3.3.tgz` (SHA-verified tarball) for reproducible installs on restricted networks. `pnpm install` works offline/mirror-independent.
- **npm registry:** `.npmrc` points at `registry.npmmirror.com` with fetch retries — adjust if you use the default registry.
- **Pricing:** prices are indicative PKR retail prices for the Pakistani market. Adjust them to match current stock before going live.

## Catalogue

10 products across **Furniture**, **Soft Furnishings**, and **Lighting**: beds, sofas, armchairs, dining tables and chairs, bedside tables, curtains, cushions, carpets, and floor lamps. Product photos are served from Unsplash.
