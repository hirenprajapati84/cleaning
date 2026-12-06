# Enquiry form configuration

The form submits all selected job types as repeated `job_types[]` fields, together with the weekly budget and other site/procurement details.

1. Create a Formspree form using the monitored Altis enquiry email.
2. Verify the receiving email address with Formspree.
3. Put the endpoint URL in `assets/site-config.js` as `formEndpoint`.
4. Submit a test enquiry with at least three job types and a weekly budget selection.
5. Confirm the received email contains every repeated `job_types[]` value and all other fields.
6. Test an invalid email, missing required field and a failed network submission.

The front-end does not store or send enquiries while the endpoint is blank. This is intentional; connect and test before launch.
