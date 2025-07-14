# Content strategy

## Page Content Structure

### Home Page

- **Hero sections:** Multiple hero content items that separate posts chronologically
  - Latest hero section at the beginning of the page
  - Other hero sections inserted between posts based on their dates
  - Each hero serves as location header for posts from that time period
  - Structure: Photo (portrait for mobile, landscape for desktop) + custom text (header + additional text)
  - Date field: Hidden date used for chronological ordering with posts (not visible to users)
- **Posts stream:** Chronological feed (newest first), no pagination
  - Short posts: Display in full
  - Long posts: Display excerpt with "More" button → links to detail page
  - All posts have individual detail pages with unique URLs
  - Posts separated by hero sections based on time/location periods
- **Tag filtering:** Filter posts by clicking tags (functionality on home page)

### About Us Page

- **Family photo:** Group photo of the family
- **About us together:** Short text about the family
- **Trip story:** Explanation of why you decided to take this 9-month Asia trip
- **Individual member profiles:** Short text about each family member

### Our Journey Page

- **Vertical timeline:**
  - Date (from) and optional date (to) for past events
  - Location (City and country)
  - Short description (optional)
  - Color-coded indicators: green (completed), orange (current), gray (future/planned)
  - Clickable tags → redirect to home page with filtered posts

### Travel Tips Page

- **Hero section:** Photo (portrait for mobile, landscape for desktop) + custom text (header + additional text)
- **Tips stream:** Same format as home page but for tips content
  - Short tips: Display in full
  - Long tips: Display excerpt with "More" button → links to detail page
  - All tips have individual detail pages with unique URLs
- **Tag filtering:** Separate tag collection from posts
- **Multiple tags:** Each tip can have multiple tags

### Contact Page

- **Current time zone information**
- **Email contact**
- **WhatsApp contact**

### Footer Pages

#### Privacy Policy

- Standard privacy policy template for personal websites
- Newsletter data collection and usage section
- Cookie policy (for analytics)
- GDPR compliance statements

#### Content Usage Policy

- Clear disclaimer that all content is private
- No usage permitted without explicit consent from the family

## Content Elements

### Hero Sections

- **Structure:** Photo + custom text + hidden date (home page only)
- **Photo:** Two versions (portrait for mobile, landscape for desktop)
- **Text:** Header + additional text
- **Date:** Hidden field for chronological ordering (home page hero sections only, not visible to users)
- **Usage:**
  - **Home page:** Multiple hero sections as content type, used to separate posts chronologically by location/time periods
  - **Travel Tips page:** Single static hero section

### Newsletter Signup (Fixed Footer)

- Email input field + submit button
- Encouraging signup text
- Success/confirmation message after signup
- Privacy notice/link to privacy policy
- Unsubscribe information
- Frequency information: notifications about new posts + final notice when trip ends

### Author Attribution

- **Display:** Author name + small profile photo
- **Tagging:** Each author has their own tag for filtering

### Call-to-Action Buttons

- **"More" button:** For post/tip excerpts → leads to detail page
- **"Back to top" button:** For long content

### Media Content

- **Flexibility:** Posts/tips can have no media, single photo, or combinations
- **Main picture:** Each post/tip has primary/first image
- **Multiple photos:** "Show more" button loads detail page
- **Videos:** First photo serves as thumbnail with play icon indicator
- **Image viewing:** Lightbox/modal for larger versions
- **Unlimited photos:** Can be embedded within text content (HTML format)
- **Metadata:** Photos and videos can have optional title and description

### Navigation & UX

- **Sticky navigation:** Top bar with hamburger menu
- **Fixed footer:** Always visible with newsletter signup
- **Custom 404 page:** Special designed error page
- **Accessibility:** Alt text for photos

### Tagging System

- **Posts tags:** Flexible system, any tags can be added
- **Tips tags:** Separate collection from posts
- **Author tags:** Each family member has their own tag
- **Functionality:** Clickable tags filter content on respective pages

## Content Management

### Content Types

- **Posts:** Daily/weekly content from multiple family authors
- **Travel Tips:** Separate content type with own tagging system
- **Hero Sections:** Multiple items used on home page to separate posts chronologically by location/time periods
- **Static pages:** About us, Contact, Privacy Policy, Content Usage Policy

### Dynamic vs Static Content

- **Static:** All page content, footer content, Travel Tips page hero section
- **Dynamic:** Posts, tips, and hero sections content (stored in JSON files)
- **Author system:** Multi-author capability with attribution

### Organization

- **Posts:** Chronological organization (newest first)
- **Tips:** Stream format with tag-based filtering (newest first)
- **Tags:** Separate collections for posts vs tips
- **Media:** Integrated within content with optional metadata
