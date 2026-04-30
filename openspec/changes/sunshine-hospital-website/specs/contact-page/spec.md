## ADDED Requirements

### Requirement: Contact information display
The `/contact` page SHALL display the hospital's full address, phone number(s), email address, and emergency contact number in a styled card layout using shadcn `Card` and React Icons.

#### Scenario: Contact details render
- **WHEN** a user navigates to `/contact`
- **THEN** address, phone, email, and emergency contact SHALL all be visible

### Requirement: Embedded map
The `/contact` page SHALL include an embedded map showing the hospital location. An OpenStreetMap `<iframe>` embed OR a styled placeholder card with the address text SHALL be used (no Google Maps API key required).

#### Scenario: Map section renders
- **WHEN** a user navigates to `/contact`
- **THEN** a map or map placeholder section SHALL be visible in the page layout

### Requirement: Contact form
The `/contact` page SHALL include a contact form with fields: Name (required), Email (required, valid format), Phone (optional), Subject (required), and Message (required, minimum 10 characters). The form SHALL use shadcn `Form` and `react-hook-form`.

#### Scenario: Form validates on submit
- **WHEN** a user submits the contact form with empty required fields
- **THEN** inline error messages SHALL appear

#### Scenario: Successful contact form submission
- **WHEN** a user fills in all required fields and submits
- **THEN** a shadcn `Sonner` toast SHALL appear: "Message sent! We'll get back to you shortly." and the form SHALL reset
