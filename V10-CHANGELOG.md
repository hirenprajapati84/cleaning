# Altis website V10 — change log

## Contact and lead capture
- Rebuilt the contact page around a commercial site-assessment enquiry.
- Grouped fields into customer details, premises and cleaning requirements.
- Added required-field validation, optional qualification fields, consent and a honeypot field.
- Replaced mailto-based submission with an AJAX Formspree integration pattern.
- Added inline sending, success, configuration and error messages; no pop-up or email-client launch.
- Form endpoint remains intentionally blank pending owner configuration.

## Images and visual presentation
- Added three optimised local WebP image variants from one original AI-generated illustrative commercial-office cleaning scene.
- Added images to the homepage, contact, about, services, industries, service-management and office-cleaning pages.
- Added descriptive alt text, intrinsic dimensions, lazy loading where appropriate and a high-priority homepage hero image.
- Clearly label imagery as illustrative rather than genuine Altis staff or client-site photography.

## SEO and technical
- Aligned canonical URLs, Open Graph URLs, sitemap, robots.txt and llms.txt with the currently published GitHub Pages project URL.
- Sitemap contains indexable pages only; privacy and 404 pages are excluded.
- Added social sharing image metadata.
- Added skip links and consistent navigation labels.
- Preserved the V9.1 responsive navigation stability patch and improved reduced-motion support.
- Updated asset cache versions to V10.

## Still requires owner action
- Configure the Formspree endpoint in `assets/site-config.js` and test a real notification.
- Review and approve the privacy notice after selecting the form provider.
- Confirm the custom domain is connected before changing canonical URLs to it.
- Replace illustrative images with genuine Altis team/site photographs when available and authorised.
- Connect Search Console, analytics and conversion tracking using the owner's accounts.
