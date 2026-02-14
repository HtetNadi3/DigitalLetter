## Digital Letter Vault

A warm, minimalist keepsake box for letters to loved ones — built with **Next.js App Router**, **Tailwind CSS**, **Framer Motion**, and **Lucide React**.

### Tech stack

- **Next.js (App Router)** — `app/` directory with static export enabled
- **React / TypeScript**
- **Tailwind CSS** with soft, warm palette
- **Framer Motion** for gentle, paper-like animations
- **Lucide React** for lightweight icons

### Core pages

- `/` — Landing page with **Write a letter** and **Unlock a letter** actions
- `/write` — Writing interface with:
  - Categories: Birthday, Anniversary, Love, Family, Custom
  - Topic / prompt field (e.g. _“To read when you miss me”_)
  - Large, serif-letter textarea
  - Secret key input to secure each letter
- `/unlock` — Unlock interface:
  - Secret key field
  - When a matching letter is found, it unfolds with a gentle animation

### Data model & storage

- Letters are stored in **`localStorage`** under the key `digital-letter-vault`
- A small hook in `lib/useLetters.ts` provides:
  - `letters` — all stored letters
  - `addLetter(...)` — add a new letter
  - `findBySecretCode(code)` — find a letter by its secret key
- On first load, a **seed letter** is created with the key `warm-tea-123` for quick testing.

This structure is intentionally simple so you can later:

- Replace `useLetters` implementation with **MongoDB** or another database
- Keep the same React components and props, only swapping where the data comes from

### Running locally

1. Install dependencies:

```bash
npm install
```

2. Run the dev server:

```bash
npm run dev
```

3. Open `http://localhost:3000` in your browser.

### Static export / deployment (e.g. Render static site)

This project is configured for **static export**:

- `next.config.mjs` sets:

```js
export default {
  output: 'export',
  images: { unoptimized: true }
};
```

- `package.json` has:

```json
{
  "scripts": {
    "build": "next build && next export"
  }
}
```

To build static files:

```bash
npm run build
```

The static site will be in the `out/` directory, which you can deploy to Render as a **static site**.

### GitHub / Render notes

- Initialize a git repo if you haven’t already:

```bash
git init
git add .
git commit -m "Initial Digital Letter Vault"
```

- Push to GitHub, then point Render’s **Static Site** to that repo and set the build command and publish directory:
  - **Build command**: `npm install && npm run build`
  - **Publish directory**: `out`

