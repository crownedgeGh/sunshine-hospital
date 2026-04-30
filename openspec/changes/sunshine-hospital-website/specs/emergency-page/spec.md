## ADDED Requirements

### Requirement: Emergency contact display
The `/emergency` page SHALL prominently display the emergency hotline number in large, high-contrast text (using `text-destructive` or `text-primary`) with a click-to-call `tel:` link. The page SHALL also display ambulance contact details.

#### Scenario: Emergency number renders prominently
- **WHEN** a user navigates to `/emergency`
- **THEN** the emergency phone number SHALL be displayed in large, visually prominent text above the fold

#### Scenario: Click-to-call works on mobile
- **WHEN** a user on a mobile device taps the emergency number
- **THEN** the device SHALL initiate a phone call via the `tel:` link

### Requirement: Emergency instructions
The `/emergency` page SHALL display a step-by-step list of instructions for what to do in a medical emergency (e.g., "Stay Calm", "Call our emergency line", "Do not move the patient", "Meet our team at Emergency Gate").

#### Scenario: Emergency instructions render
- **WHEN** a user navigates to `/emergency`
- **THEN** at least 4 numbered emergency instruction steps SHALL be visible

### Requirement: Ambulance details
The `/emergency` page SHALL display ambulance availability information (24/7), the ambulance contact number, and a brief description of coverage area.

#### Scenario: Ambulance info renders
- **WHEN** a user navigates to `/emergency`
- **THEN** ambulance availability, contact number, and coverage area SHALL be displayed
