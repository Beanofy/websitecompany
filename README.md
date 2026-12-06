# Xtra Pack Trading L.L.C. website

Official website of Xtra Pack, a packaging and hygiene materials supplier in Al Jurf, Ajman, UAE.
Live at **https://xtrapacktrading.com** (GitHub Pages, `main` branch, custom domain in `CNAME`).

Plain HTML, CSS and vanilla JavaScript. There is no build step and nothing to install.

## Structure

```
index.html                 the page (header, hero, catalogue, about, industries, contact, footer)
404.html                   GitHub Pages "not found" page
assets/css/styles.css      design system (CSS custom properties) and all styles
assets/js/products.js      product data: the only file to edit for products
assets/js/main.js          navigation, search and filters, product dialog, enquiry form
assets/images/logo/        official XP logo (original PNG plus small web versions) and icons
assets/images/hero/        hero photo (original JPG plus WebP sizes)
assets/images/products/    product photos as WebP; originals in products/original/
assets/images/og-image.jpg social sharing image
favicon.ico, robots.txt, sitemap.xml, CNAME
Xtra-Pack-Catalogue.html   previous single-file catalogue, kept for reference (noindex)
```

## Adding or editing a product

1. Add the photo, ideally on a white background, as `assets/images/products/<id>.webp`.
   To convert a JPG with ffmpeg: `ffmpeg -i photo.jpg -c:v libwebp -quality 80 <id>.webp`
2. Copy an entry in `assets/js/products.js` and update its fields. The comment at the top of that file explains each one.
3. Commit and push to `main`. GitHub Pages publishes the change within a minute or two.

Do not add prices, certifications or specifications unless the sales team has confirmed them.

## Enquiries

The site has no server, so the contact form does not send anything itself. It opens the visitor's
email app with a prepared message to sales@xtrapacktrading.com. If you set up a form service later
(for example Formspree or Basin), point the form at it in `main.js`.

## Local preview

Serve the folder with any static server, for example `npx serve .`, and open the printed address.
Opening `index.html` directly from disk also works.
