# Media Content Strategy

## Media Types & Requirements

### Images

- **Primary formats:** JPEG (photos from smartphones), PNG (prepared graphics/hero images)
- **Quality standards:** Natural smartphone quality, no technical standards but exclude poor quality content
- **Dimensions:** One standard size for blog display (responsive handled automatically)
- **File size limits:** No specific limits (Google Photos handles optimization)
- **Sources:** Any of the 6 family members using smartphones during the trip
- **Content approach:** Any interesting moment worth sharing with family/friends audience

### Videos

- **Hosting preference:** YouTube unlisted videos (free, private, embeddable)
- **Video quality:** Smartphone quality, no technical standards
- **Duration guidelines:** Mostly 15 seconds, maximum 1 minute
- **Content frequency:** Special moments only (not daily documentation)
- **Thumbnails:** YouTube automatic thumbnails (no customization needed)
- **Privacy:** Unlisted videos accessible only via direct link embedding

## Content Creation Guidelines

### Photography Approach

- **Aesthetic:** Natural, spontaneous smartphone photography
- **Content themes:** Free choice by family members - daily life, landscapes, cultural experiences, food, family moments
- **Quality approach:** Realistic travel conditions, various lighting and weather situations
- **Subject matter:** Any interesting moments, avoiding photos of other people without permission

### Video Creation Approach

- **Style:** Short, spontaneous smartphone videos
- **Content focus:** Special moments worth preserving and sharing
- **Technical approach:** Handheld smartphone recording, natural conditions
- **Family participation:** Any family member can create video content

## Technical Specifications

### Image Integration

- **Storage:** Google Photos dedicated album for entire Asia trip
- **Embedding:** Direct embedding from Google Photos into blog posts
- **Selection process:** Upload curated content to Google Photos, then select best for blog posts
- **Display:** One standard size for all photos on blog
- **Descriptions:** Brief captions in blog posts, detailed context in post text

### Video Integration

- **Platform:** YouTube unlisted videos
- **Embedding:** Direct YouTube embed codes in blog posts
- **Loading:** Standard YouTube loading (no optimization needed)
- **Controls:** Standard YouTube player controls
- **Mobile:** YouTube's built-in mobile optimization

## Asset Management

### File Organization

```
Google Photos:
- One album: "Seydovci v Azii"
  - Curated photos from all 6 family members
  - Selected content for potential blog use

YouTube:
- Unlisted videos for trip moments
- Accessible only via direct links

Git Repository:
/src/
  /images/
    /hero/         # Prepared hero images for blog structure
    /ui/           # Static interface elements
    /graphics/     # Any prepared graphics or logos
```

### Naming Conventions

- **Photos:** `location-event[-family-member1-member2][-number].jpg`
  - Example: `bangkok-temple-dad-son1-01.jpg`
  - Example: `cambodia-sunrise-family-02.jpg`
- **Videos:** Descriptive YouTube titles for organization
- **AI handling:** Automatic organization and duplicate number handling by AI agent

### Content Workflow

- **Creation:** Any family member captures content on smartphone
- **Collection:** Upload selected content to dedicated Google Photos album
- **Curation:** Parents select best content for blog posts from Google Photos
- **Publishing:** All family members can create Git change requests, only parents approve production publishing
- **Integration:** Embed selected photos/videos directly into blog posts
- **Backup:** Automatic backup via Google Photos and YouTube platforms

## Performance Optimization

### Loading Strategy

- **External hosting:** Google Photos and YouTube handle delivery optimization
- **Lightweight repository:** Git repository stays small with external media hosting
- **Standard loading:** No special lazy loading or progressive enhancement needed
- **Bandwidth:** External platforms handle compression and delivery optimization

### Mobile Optimization

- **Responsive handling:** Google Photos and YouTube provide mobile-optimized delivery
- **Data considerations:** External platforms handle appropriate sizing for connections
- **User experience:** Standard mobile behavior from established platforms

## Privacy & Access Control

### Privacy Standards

- **YouTube videos:** Unlisted (not discoverable, accessible only via direct link)
- **Google Photos:** Private album, shared content embedded in blog only
- **People photography:** No photos of other people without explicit permission
- **Content approval:** Parental oversight for all published content

### Family Content Management

- **Multi-author creation:** All 6 family members can contribute content
- **Review process:** Parents make final publishing decisions
- **Change management:** Git-based workflow for content updates
- **Access control:** Private blog with link-only access (no search engine discovery)

## Storage & Hosting

### External Storage Strategy

- **Photo hosting:** Google Photos unlimited storage for trip album
- **Video hosting:** YouTube free unlisted video hosting
- **Backup strategy:** Automatic cloud backup via Google Photos and YouTube
- **Cost optimization:** Free tier usage for both platforms

### Repository Management

- **Git storage:** Only static assets (hero images, UI elements)
- **Content references:** Links and embed codes for external media
- **Lightweight approach:** Keeps project repository small and manageable
- **Version control:** Content managed through AI agent with Git workflow
