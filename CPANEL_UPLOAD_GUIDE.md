# cPanel Upload Guide — Oryx Advertising Solutions W.L.L (React App)

## 1. Local development (optional)
```bash
cd oryx-react
npm install
npm run dev
```

## 2. Build for cPanel
```bash
cd oryx-react
npm run build
```
This creates a production-ready **`dist/`** folder containing:
- `index.html`
- `static/` (bundled JS & CSS)
- `assets/` (169 deduplicated images — ~54 MB total, down from ~267 MB)
- `.htaccess` (Apache SPA rewrite rules so every route like `/about`, `/signages`, `/contact` works on refresh without 404 errors)

## 3. Upload to cPanel
1. Zip the **contents inside `dist/`** (not the `dist` folder itself — `index.html`, `.htaccess`, `static/`, and `assets/` must sit directly at the root of the zip).
2. Log in to **cPanel → File Manager → `public_html`** (or your addon domain's document root).
3. Make sure **Show Hidden Files (dotfiles)** is enabled in File Manager **Settings** so you can confirm `.htaccess` is present.
4. Back up any old files in `public_html`, then upload and **Extract** your zip directly into `public_html/`.
5. Verify that `public_html/index.html` and `public_html/.htaccess` exist directly inside `public_html/`.
6. Test refreshing sub-pages directly (e.g. `https://yourdomain.qa/signages`, `https://yourdomain.qa/contact`).

## Notes
- Forms: All 9 service page enquiry modals and the `/contact` page form send enquiries directly to WhatsApp (`+974 6667 8184`).
- Email: `info@oryxadvertising.qa` is configured globally in `src/data/siteConfig.js`.
- Subfolder deployment: If deploying into a subfolder (e.g. `public_html/site/`), update `base` in `vite.config.js`, `basename` in `<BrowserRouter>`, and `RewriteBase` in `public/.htaccess`.
