# Toy Store

A toy e-commerce storefront built with Next.js 15, React 19 and TypeScript,
styled with Tailwind CSS, backed by Supabase, with Stripe for payments.

## Stack

- **Next.js 15** (App Router) + **React 19** + **TypeScript**
- **Tailwind CSS** for styling, **lucide-react** for icons
- **Supabase** (`@supabase/supabase-js`) for data, with schema/setup under
  `toy-store/supabase/`
- **Stripe** for checkout payments

## Run locally

The application lives in the `toy-store/` subdirectory:

```bash
cd toy-store
npm install
npm run dev
```

Then open http://localhost:3000.

Other scripts: `npm run build`, `npm run start`, `npm run lint`
(TypeScript type-check).

## Project layout

```text
toy-store/
├── app/          # Next.js App Router pages
├── components/   # UI components
├── lib/          # shared logic and service clients
└── supabase/     # Supabase schema and setup
```

## Configuration

Supabase and Stripe credentials are required for data and payments; supply
them through your local environment configuration and never commit real keys.

## Licence

MIT — see [LICENSE](LICENSE).
