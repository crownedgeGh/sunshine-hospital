## ADDED Requirements

### Requirement: Privacy Policy page
The `/privacy-policy` page SHALL render the hospital's privacy policy content in a readable, long-form layout with a table of contents (anchor links) and clearly labeled sections.

#### Scenario: Privacy Policy page renders
- **WHEN** a user navigates to `/privacy-policy`
- **THEN** the page SHALL display the privacy policy with at least 5 distinct sections (Data Collection, Use of Information, Third-Party Sharing, Cookies, Contact Us)

### Requirement: Terms and Conditions page
The `/terms` page SHALL render the hospital's terms and conditions in a long-form layout with clearly labeled sections.

#### Scenario: Terms page renders
- **WHEN** a user navigates to `/terms`
- **THEN** the page SHALL display terms and conditions with at least 4 sections (Use of Website, Medical Disclaimer, Limitation of Liability, Governing Law)

### Requirement: Disclaimer page
The `/disclaimer` page SHALL render a medical disclaimer informing users that website content is for informational purposes only and does not constitute medical advice.

#### Scenario: Disclaimer page renders
- **WHEN** a user navigates to `/disclaimer`
- **THEN** the disclaimer text SHALL be displayed clearly, with a note that users should consult a qualified medical professional for medical decisions
