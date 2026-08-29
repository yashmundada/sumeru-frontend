# Sumeru Beverages — Frontend

React + Vite frontend for the Sumeru Beverages website.

## Requirements
- Node.js 18+

## Run it

```bash
cd frontend
npm install
npm run dev
```

Opens on **http://localhost:5173**. API calls to `/api/*` are proxied to the
Spring Boot backend at `http://localhost:8080` (see `vite.config.js`) — make
sure the backend is running too (see `../backend/README.md`).

## Build for production

```bash
npm run build
```

Outputs static files to `dist/`. You can either:
- serve `dist/` with any static host, or
- copy its contents into the Spring Boot backend's
  `src/main/resources/static/` folder so the whole site is served by the
  single Spring Boot jar.

## Structure

```
src/
  components/       Navbar, Hero, WhySumeru, ProductSection, ContactSection, Footer
  api.js            fetch helpers for /api/products and /api/contact
  useReveal.js       scroll-reveal animation hook
  index.css          all styling (design tokens + component styles)
  App.jsx / main.jsx entry points
```

The **Product** section fetches the bottle's details from
`GET /api/products` on load. The **Contact** form posts to
`POST /api/contact`, which the backend saves and can list back via
`GET /api/contact`.
