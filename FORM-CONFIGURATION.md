# Connect the Altis enquiry form (required before launch)

The contact form is now built to submit asynchronously and show inline success/error messages. It does not launch an email application, open pop-ups, or silently claim that a message has been sent.

## Connect Formspree
1. Create a form at https://formspree.io/ using an email address monitored by Altis.
2. Verify the receiving email address with Formspree.
3. Copy the form endpoint, which looks like `https://formspree.io/f/xxxxxxxx`.
4. Open `assets/site-config.js` and set `formEndpoint` to that exact endpoint.
5. Commit and push the updated file to GitHub Pages.
6. Submit a real test enquiry and confirm that the notification arrives.
7. Update `privacy.html` to identify the actual form provider and confirm its data handling, retention and privacy contact details.

Do not put API secrets, passwords or private tokens in this public repository. A public form endpoint is not a secret.

## Current state
`formEndpoint` is intentionally blank because Altis has not yet supplied a confirmed form endpoint or monitored enquiry email. Until it is configured, the page will clearly explain that online submission is not connected; it will not pretend to send the enquiry.
