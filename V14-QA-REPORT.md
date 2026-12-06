# V14 Quality Assurance Report

## Scope
- Entire static website: 133 HTML pages.
- Contact enquiry wizard and responsive navigation.
- All local HTML links and image references.
- Image presentation and service-page hero photography.
- Desktop and mobile layout smoke tests.

## Changes
- Every normal page now uses the same eight navigation tabs in the same order: Home, Services, Industries, Service management, Service areas, Resources, About, Contact.
- Desktop navigation uses equal-width grid cells, preventing the active state from moving neighbouring tabs.
- Tablet/mobile navigation uses one consistent menu breakpoint and supports Escape, outside click and link selection.
- The enquiry form's submit button is hidden in the initial markup and is revealed only on the final step. Earlier steps show Next; Back preserves entered information.
- Wizard validation no longer cycles through all steps when the final button is pressed.
- Repaired 20 pre-existing malformed image/heading or image/container boundaries found in the V13 HTML.
- Added four individually framed 768 x 512 WebP photographs and mapped service and industry hero images to larger image assets.
- Standardised responsive image sizing and object-fit framing.

## Automated/static checks
- 133 HTML files inspected.
- One identical navigation label/order pattern across all pages that use the shared header.
- Zero duplicate HTML IDs.
- Zero broken local links or image references.
- Zero remaining malformed `<img <...` patterns.
- All 25 service pages contain a service image.
- JavaScript syntax check passed.
- ZIP integrity check passed.

## Browser checks
Using headless Chromium with inlined local CSS, JavaScript and images:
- 133 pages loaded at a 390 px mobile viewport.
- Six key pages checked at a 1440 px desktop viewport.
- No JavaScript page errors detected.
- No mobile page-level horizontal overflow detected (excluding the intentionally simplified 404 page which does not use the full navigation).
- Navigation tab coordinates and widths matched exactly across Home, Contact, Resources and Services at desktop width.
- Enquiry wizard tested end-to-end through all five sections: Next visible on earlier steps; final submit visible only on the last step; consent visible on the final step; Back preserved selected services.
- Mobile navigation open, Escape close and responsive menu visibility tested.

## Not tested / launch dependencies
- Real Formspree delivery: endpoint is not configured yet.
- Cross-browser testing on physical iOS/Android devices and older browsers.
- Actual production hosting/cache behaviour after GitHub Pages deployment.
- Altis must confirm all service capabilities, insurance and operating coverage before promoting specialist services as available.
- Responsive breakpoint sweep on the homepage at 1920, 1440, 1366, 1280, 1201, 1200, 1024, 768, 390 and 320 px: no document-level horizontal overflow; desktop tabs remain equal-width and the mobile menu activates at the defined breakpoint.
- All 25 service pages and all 8 industry pages now use a dedicated primary image asset at least 500 px wide (typically 760 x 760 or 768 x 512).
