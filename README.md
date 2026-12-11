# Isha Ladies Salon

Static website for a ladies’ salon in France Cluster, International City, Dubai.

## Pages

- `about.html`
- `contact.html`
- `faq.html`
- `index.html`
- `inspiration.html`
- `process.html`
- `products.html`
- `services/bridal.html`
- `services/colour.html`
- `services/facials.html`
- `services/hair.html`
- `services/nails.html`
- `services/threading.html`
- `services.html`

Vercel serves `404.html` for missing pages. The sitemap lists the 14 content pages.

## Deployment

Import the repository into Vercel with the **Other** framework preset. Use the repository root and output directory `.`. Leave install and build commands empty.

The site origin is https://isha-ladies-salon.vercel.app/. To use a new origin, run the following command from the repository root and redeploy.

```sh
node scripts/set-site-url.mjs https://real-domain
```

The command updates HTML metadata, the sitemap, robots.txt and this README. Repeating it with the same origin leaves those files unchanged.

## Mobile loading

Serve responsive WebP photographs with srcset, sizes, width, height and descriptive alt text. Preload each photographic hero with its matching responsive candidates and high fetch priority. Use lazy loading and asynchronous decoding for images below the hero. Use a new filename when replacing an immutable cached asset. The social preview is a 1200 × 630 JPEG.

The pages share one stylesheet, self-hosted WOFF2 fonts with font-display swap and a deferred script.

## Owner checks

The owner still needs to confirm the WhatsApp number **056 317 4116**. The **4.8** Google Maps rating was read live on 10 Dec 2026 and appears without a review count. Photographs labelled **Style inspiration** are visual references, not the client’s work.
