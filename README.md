# Decors Store — Form & Fibre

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
- **Demo pricing:** the 18 catalogue products added below the original 6 are tagged `Demo` with placeholder prices. Replace prices and remove the `Demo` tags before going live.

## Catalogue

24 products across **Lighting**, **Objects**, **Wall Art**, and **Mirrors**. The first 6 products are the original launch items; IDs 7–24 are demo catalogue entries.
