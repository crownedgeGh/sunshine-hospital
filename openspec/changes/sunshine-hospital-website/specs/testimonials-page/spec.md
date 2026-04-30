## ADDED Requirements

### Requirement: Testimonials listing page
The `/testimonials` page SHALL display all patient testimonials from `src/data/testimonials.js` as a masonry-style or grid layout of shadcn `Card` components, each showing patient name, star rating, review text, and treatment received.

#### Scenario: All testimonials render
- **WHEN** a user navigates to `/testimonials`
- **THEN** all testimonial cards SHALL be visible with name, rating, review text

#### Scenario: Star rating renders correctly
- **WHEN** a testimonial with a rating of 4 is rendered
- **THEN** 4 filled star icons and 1 empty star icon SHALL be displayed using React Icons

### Requirement: Video testimonial placeholder
The testimonials page SHALL include a section for video testimonials. Since no real video assets exist, each video testimonial SHALL render as a card with a thumbnail placeholder and a play icon overlay.

#### Scenario: Video testimonial placeholder renders
- **WHEN** a video testimonial item exists in the data
- **THEN** a card with a placeholder image and a centered play button icon SHALL be displayed
