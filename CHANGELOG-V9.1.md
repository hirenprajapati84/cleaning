# Altis Commercial Cleaning website — V9.1 stability patch

## Navigation fixes
- Replaced the narrow mobile-only menu breakpoint with a tablet-and-small-laptop responsive menu, preventing the desktop navigation links and CTA from squeezing out or disappearing at intermediate viewport widths.
- Uses one predictable collapsed menu below 1241px and a full horizontal navigation above that width.
- Added explicit `aria-controls`, open/close labels, Escape-to-close, outside-click-to-close, close-on-navigation and resize reset behaviour.
- Prevents the fixed mobile enquiry bar from covering the expanded menu.
- No popup, alert, confirmation, prompt or new-window behaviour is included in the site script.
- Added CSS/JS cache-busting query versions so browsers fetch the corrected assets after deployment.

## Validation
- 116 HTML pages scanned.
- No broken local links or local CSS/JS asset references.
- No duplicate HTML IDs detected.
- Navigation toggle and navigation element present across all non-404 pages.
- JavaScript syntax validation passed with Node.js.
- Static link/asset validation passed. A real browser automation run was not available in this build environment.

## Deployment
Replace the entire contents of the GitHub Pages repository root with the contents of this ZIP, keeping the `.git` directory if using a local clone. Commit and push to `main`. Then test the live site at desktop, tablet and mobile widths; use a hard refresh (Ctrl+F5) if an old stylesheet is cached.
