# Sample Clinic Website

A responsive multi-page white-and-blue corporate website concept for a multi-speciality clinic.

## Pages
- `index.html` — Home
- `about.html` — About
- `departments.html` — Departments
- `doctors.html` — Doctor profile placeholders
- `services.html` — Services
- `health-resources.html` — Health resources
- `appointments.html` — Appointment request form
- `contact.html` — Contact form

## Connect Formspree

1. Create two separate forms in your Formspree account.
2. Copy the Contact form ID and Appointment form ID.
3. Open `contact.html` and replace `YOUR_CONTACT_FORM_ID` in the form `action` URL:
   `https://formspree.io/f/YOUR_CONTACT_FORM_ID`
4. Open `appointments.html` and replace `YOUR_APPOINTMENT_FORM_ID`:
   `https://formspree.io/f/YOUR_APPOINTMENT_FORM_ID`
5. In Formspree, configure the notification email and complete any required email verification.
6. Test both forms using the deployed website.

The forms use JavaScript `fetch()` to submit to Formspree and show success/error feedback. They will not submit until the placeholder IDs are replaced.

## Run locally
You can open `index.html` directly, or use VS Code Live Server for a more reliable local preview.

## Before publishing
- Replace sample clinic details, address, phone and email with verified information.
- Replace illustrative doctor names and profile details with verified clinician information and credentials.
- Confirm the actual departments, services and opening hours.
- Replace stock images if you have licensed clinic photography.
- Add your privacy policy and obtain appropriate consent for handling personal information.
- Do not collect sensitive medical records or detailed clinical histories through a basic contact form.
- Appointment submissions are requests only; they do not confirm availability or book a clinical slot automatically.

## Notes
Google Fonts and Unsplash images are loaded from external services, so an internet connection is required for those assets.
