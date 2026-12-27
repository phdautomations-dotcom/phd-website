# PHD Automations SEO

The canonical origin remains the existing `https://phdautomations.com`. Update `src/lib/seo.ts` if the production domain changes; canonical, social, structured data and sitemap URLs share this source.

The homepage is the only public page. Its services, parts, about and contact sections are anchors, so the sitemap lists one page. JSON-LD describes the existing business, website and services using the contact details already displayed on the website. There are no invented ratings, prices or certifications.

The favicon contains only the green `phd` lettering inside a white circle, with transparent corners. Files: `public/favicon.png` (96 square canvas), `public/apple-touch-icon.png` (180 square canvas), `src/app/favicon.ico` (16, 32, 48, 96). The original full logo remains the business logo and social image.

Favicon made with the built-in image_gen tool from the existing PHD logo. Final edit prompt: preserve the green italic phd lettering, center it inside a smooth opaque white circular disc with transparent outer margins, remove all stray edge pixels, and add no border, shadow or decoration. Sharp converts the generated transparent master into the delivery sizes, preserving alpha. `circular-icons.cjs` verifies transparent corners and opaque centers in both PNGs and every ICO frame.

ERP proxy routes receive X-Robots-Tag noindex/nofollow, and robots.txt disallows their crawl. Authentication remains responsible for access control.

After deploying to the actual production domain, verify the homepage, favicon.png, favicon.ico, robots.txt and sitemap.xml return successful responses. In the owner's verified Google Search Console property, submit `/sitemap.xml` and request indexing of the homepage. Do not add a fabricated verification token. Google determines when to recrawl and whether to show the favicon; this cannot be guaranteed.

Reference: https://developers.google.com/search/docs/appearance/favicon-in-search

Service coverage is pan-India, including Delhi NCR: Delhi, Noida, Faridabad, Palwal, Gurugram and Manesar. Business and service areaServed data share this coverage. Faridabad remains the existing physical contact address, not the service boundary.
