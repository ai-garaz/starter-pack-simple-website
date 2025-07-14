# Other mixed context

> This document stores all other information which doesn't fit (yet) into any other documentation file.

## User Journey Patterns

Based on discussion during website structure design:

1. **Primary flow**: Visitors come to home page to see what's new, scroll chronologically through past content
2. **Direct access**: When links to specific events/moments are shared, users start from those specific posts
3. **Newsletter engagement**: Users want to subscribe to email notifications about new content

## Technical Implementation Decisions

### Technology Stack Choices

UPDATE (from technical specifications phase):

- **Package Manager:** npm (classic package manager)
- **Node.js Version:** LTS v20.x for stability and long-term support
- **Interactive Components:** React islands approach for tag filtering and newsletter functionality only
- **Form Protection:** HTML5 validation + rate limiting instead of external CAPTCHA services
- **Content Validation:** Zod schemas for strict content type checking
- **Build Configuration:** TypeScript strict mode with path aliases for better code organization

### Development Workflow Decisions

UPDATE (from technical specifications phase):

- **Branch Strategy:** Feature branches with pull request workflow for family collaboration
- **Content Updates:** AI agent-driven through Git with family member PR creation and parental approval
- **Local Development:** Port 4321 (Astro default) with hot reload for content changes
- **Deployment:** Automatic on main branch push to Cloudflare Pages
- **Environment Variables:** Managed through Cloudflare dashboard for security

### Performance & Monitoring Strategy

UPDATE (from technical specifications phase):

- **Performance Targets:** Core Web Vitals goals - LCP < 2.5s, FID < 100ms, CLS < 0.1, TTFB < 800ms
- **Bundle Size Limits:** < 50KB JavaScript, < 100KB CSS
- **Monitoring:** Cloudflare Analytics integration for privacy-focused tracking
- **Testing:** Lighthouse CI integration for automated performance testing
- **Maintenance:** Monthly dependency updates via Dependabot, quarterly performance audits

### Contact Method Decision

- **Contact form**: Initially considered but rejected during functional requirements analysis
- **Preferred method**: Direct email and WhatsApp contact display only
- **Rationale**: Simpler implementation, direct communication preferred during travel

### Content Discovery Strategy

- **Primary method**: Chronological scrolling through content
- **Secondary method**: Tag-based filtering with multiple tag combinations
- **Search functionality**: Rejected in favor of tag-only filtering system
- **Additional filtering**: Date ranges, author filtering, and content type filtering all rejected for simplicity

### Analytics Implementation

- **Platform**: Cloudflare Web Analytics (basic visitor tracking)
- **Popular content tracking**: Track most viewed posts and tips
- **Newsletter conversion tracking**: Monitor signup success rates
- **Privacy approach**: No personal data collection beyond basic metrics

### Privacy and Compliance Decisions

- **Cookie consent**: Generic banner implementation chosen
- **GDPR compliance**: Mandatory implementation with privacy policy
- **Newsletter management**: Simple unsubscribe functionality only (no preference management)
- **Social media**: Complete isolation confirmed - no sharing buttons or profile links

### Media Content Implementation Strategy

UPDATE (from media content analysis phase):

- **External hosting approach**: Google Photos for images, YouTube unlisted for videos - keeps Git repository lightweight
- **Content workflow**: Family members upload selected content to dedicated Google Photos album, parents curate for blog
- **File naming convention**: `location-event[-family-members][-number].jpg` with AI handling duplicates
- **Quality standards**: No technical requirements, realistic smartphone quality accepted, exclude obviously poor content
- **Video approach**: 15s-1min clips for special moments only, YouTube unlisted embedding
- **Privacy approach**: Google Photos private album, YouTube unlisted videos, no photos of others without permission

## Future Considerations

### Privacy Enhancement System (Advanced Feature)

**Multi-level access control system:**

- **"private"** level (Seydovci) - see ALL posts
- **"family"** level (extended family) - see all posts except "private" tagged
- **"friends"** level (close friends) - see all posts except "private" and "family" tagged
- **"others"** level (people met on trip + anyone with link) - see only public posts

**Technical requirements:**

- Special link generation with secret codes
- Cookie-based access control
- Content filtering logic
- Tag-based privacy management

**Implementation note:** Deferred to maintain simple static website approach initially. This would add significant complexity beyond starter pack constraints.

### Interactive Features

- **Like/Comment functionality**: User expressed interest but unsure about platform/system to implement this
- **Social media integration**: Social media links skipped for now, may be added in future

UPDATE (overwriting the previous statement) - Social media integration completely rejected during functional requirements analysis for privacy reasons.

### Privacy & Security Features

- **Search engine blocking**: Prevent random discovery through search engines
- **Social media sharing prevention**: Block posting links to social media platforms if technically possible
- **Link-only access**: All content discovery through direct link sharing only

### Accessibility Approach

- **Limited scope**: Decision made to focus only on alt text for photos
- **Rationale**: Keep accessibility implementation simple and focused on most essential feature for travel blog content

UPDATE (from media content analysis phase) - Alt text and extra accessibility features rejected for simplicity. One standard photo size approach chosen over responsive sizing.

UPDATE (from technical specifications phase) - Accessibility approach changed to WCAG 2.1 AA compliance with semantic HTML and alt text, automated a11y testing with axe-core.

## Family Context

- Family name: Seyd (referred to as "Seyds" in English, "Seydovci" in Slovak)
- Trip duration: 9 months starting December 1, 2025
- Destination: Asia (Bratislava → Abu Dhabi → Dubai → Bangkok → Bali → Vietnam → China → possibly India)
- Blog title: "Seydovci v Azii"
- Family size: 6 members - Johnny Seyd (45), Simona Seyd (40), Leo Seyd (19), Matyas Seyd (13), Arthur Seyd (7), Simeon Seyd (3)
- Publishing workflow: All family members can make Git change requests, only parents approve production

### Textual Content Strategy (from textual content analysis phase)

- **Brand personality**: Adventurous, authentic, curious, and resilient
- **Content approach**: Flexible multi-tone allowing personal, casual, enthusiastic, informative, and entertaining elements
- **Content focus**: Cultural discoveries, authentic experiences, learning opportunities, practical problem-solving
- **Posts vs Tips distinction**: Posts are narrative/story-telling, Tips are instructional/educational
- **Homepage priority**: Current location display first, then real-time journey updates
- **Language approach**: English primary with no Slovak mixing, Slovak secondary with occasional English phrases

## Media Handling Decisions

### Photo and Video Requirements

- **Image optimization**: Automatic resizing and compression for different screen sizes confirmed as requirement
- **Lightbox functionality**: Modal view for enlarged photo viewing required
- **Gallery and slideshow**: Multiple photo display with navigation required
- **Video thumbnails**: YouTube/Vimeo embeds with thumbnail previews and play buttons required
- **Image metadata**: Optional titles and descriptions for photos

UPDATE (from media content analysis phase):

- **External hosting confirmed**: Google Photos for images, YouTube unlisted for videos
- **One standard size**: Single photo size approach chosen over responsive multiple sizes
- **Brief descriptions**: Minimal captions in blog posts, detailed context in post text
- **No custom thumbnails**: YouTube automatic thumbnails accepted
