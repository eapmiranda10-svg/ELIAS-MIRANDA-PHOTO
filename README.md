# Coastline Editions — Photography Print Shop

A clean, editorial print-shop website for a surf / landscape photographer. Built
with **Next.js (App Router)**, **TypeScript**, and **Tailwind CSS** — a fully
static, responsive site that deploys to **Vercel** in minutes.

- **Print Shop** (`/`) — a grid of 6 prints
- **Print detail** (`/prints/[slug]`) — large image, description, sizes, contact-to-buy
- **About** (`/about`) — bio + one large image
- **Contact** (`/contact`) — simple form + email / Instagram links

No checkout — buyers reach out via the contact page.

---

## 1. Run it locally

You need [Node.js](https://nodejs.org) 18.18+ installed.

```bash
npm install
npm run dev
```

Open <http://localhost:3000>.

Other commands:

```bash
npm run build   # production build (also catches type errors)
npm run start   # serve the production build locally
```

---

## 2. Make it yours (what to edit)

Everything you'll commonly change lives in **two data files** plus the `public/images` folder.

### Brand name, tagline, email & Instagram
Edit **`src/data/site.ts`**:

```ts
export const site = {
  name: "Coastline Editions",          // header + footer
  tagline: "Limited surf & landscape prints",
  email: "hello@example.com",          // contact + "Contact to buy"
  instagram: "https://instagram.com/yourhandle",
  instagramHandle: "@yourhandle",
};
```

Leave `instagram` as `""` to hide the Instagram links.

### The 6 prints (titles, prices, descriptions, sizes)
Edit **`src/data/prints.ts`**. Each print looks like this:

```ts
{
  slug: "first-light",                 // becomes /prints/first-light
  title: "First Light",
  priceFrom: "from $40.00",            // shown on the card
  image: "/images/first-light.svg",    // file in public/images
  alt: "Empty lineup at dawn",          // accessibility / SEO
  description: "Short story about the photo…",
  sizes: [
    { label: "8 × 10 in", price: "$40.00" },
    { label: "11 × 14 in", price: "$65.00" },
    // …
  ],
}
```

- **Add a print:** copy an entry, give it a unique `slug`. The grid and its
  detail page appear automatically.
- **Remove a print:** delete its entry.
- **Change prices/sizes:** edit the `sizes` array (or the shared `defaultSizes`
  ladder at the top of the file).

### Page text
- **Print Shop intro:** `src/app/page.tsx`
- **About bio:** `src/app/about/page.tsx` (look for `[Your Name]`, `[your coast]`)
- **Contact intro:** `src/app/contact/page.tsx`

---

## 3. Replace the placeholder images

The site ships with lightweight **SVG placeholders** in `public/images/`
(labeled "REPLACE ME"). To use real photos:

1. Drop your photo into `public/images/`, e.g. `public/images/first-light.jpg`.
   Portrait **4:5** crops look best (the layout uses a 4:5 frame).
2. Point to it in `src/data/prints.ts`:
   ```ts
   image: "/images/first-light.jpg",
   ```
3. For the About page, replace `public/images/about-portrait.svg` (or add a
   `.jpg`) and update the `src` in `src/app/about/page.tsx`.

Once **all** SVGs are replaced with `.jpg` / `.png`, you can delete the
`images` block in **`next.config.ts`** (it only exists to let SVGs render
through `next/image`).

> Tip: keep individual photos under ~1–2 MB. `next/image` optimizes them
> automatically on Vercel.

---

## 4. Make the contact form actually send (optional)

By design the form has **no backend** — on submit it just shows a thank-you
message. To receive real messages, wire `handleSubmit` in
`src/components/ContactForm.tsx` to a service such as:

- [Formspree](https://formspree.io) — point the form `action` at your endpoint
- [Resend](https://resend.com) — send via a small API route / server action
- [Web3Forms](https://web3forms.com) — no-backend form delivery

Until then, people can always email you directly via the link on the contact page.

---

## 5. Deploy to Vercel

### Option A — Git + dashboard (recommended)
1. Push this project to GitHub/GitLab/Bitbucket.
2. Go to <https://vercel.com/new> and **Import** the repository.
3. Vercel auto-detects Next.js — keep the defaults and click **Deploy**.
4. Every push to your main branch redeploys; pull requests get preview URLs.

### Option B — Vercel CLI
```bash
npm i -g vercel
vercel          # first run links/creates the project (follow prompts)
vercel --prod   # deploy to production
```

No environment variables are required for the base site.

---

## Project structure

```
src/
  app/
    layout.tsx              # fonts, header, footer, metadata
    globals.css             # Tailwind + theme tokens (colors, fonts)
    page.tsx                # "/" Print Shop grid
    about/page.tsx
    contact/page.tsx
    prints/[slug]/page.tsx  # print detail (statically generated)
    not-found.tsx
  components/
    Header.tsx
    Footer.tsx
    PrintCard.tsx
    ContactForm.tsx
  data/
    site.ts                 # brand, contact, nav
    prints.ts               # the 6 prints
public/images/              # placeholder art — replace with your photos
```

Colors and fonts are defined as theme tokens in `src/app/globals.css`
(`--color-ink`, `--color-paper`, `--font-serif`, …) if you want to adjust the
look.
