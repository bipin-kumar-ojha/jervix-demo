# Jervix Demo Studio (`jervix-demo`)

A React + Vite showcase application and landing page for building, presenting, and managing multiple interactive client demo pages under `/demos/:slug`.

## Local Development

```bash
npm install
npm run dev
```

## Production Build

```bash
npm run build
```

## Adding a New Client Demo Page

1. Create a new component under `src/demos/<ClientName>Demo.jsx`.
2. Register the client metadata in `src/data/clients.js`.
3. Map the client's `slug` to its component in `src/demos/registry.js`.

You can also click **New Client Demo** on the landing page to draft and preview a new `/demos/:slug` route directly in the browser.
