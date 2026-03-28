# Hero Component

<cite>
**Referenced Files in This Document**
- [Hero.jsx](file://src/components/Hero.jsx)
- [Hero.css](file://src/components/Hero.css)
- [Home.jsx](file://src/pages/Home.jsx)
- [App.jsx](file://src/App.jsx)
- [index.css](file://src/index.css)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [api.js](file://src/services/api.js)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Project Structure](#project-structure)
3. [Core Components](#core-components)
4. [Architecture Overview](#architecture-overview)
5. [Detailed Component Analysis](#detailed-component-analysis)
6. [Dependency Analysis](#dependency-analysis)
7. [Performance Considerations](#performance-considerations)
8. [Troubleshooting Guide](#troubleshooting-guide)
9. [Conclusion](#conclusion)
10. [Appendices](#appendices)

## Introduction
The Hero component is the primary visual showcase for featured movies or series on the landing page. It displays a full-viewport background image with a gradient overlay, presents key metadata (title, rating, year, runtime), and provides prominent call-to-action buttons for immediate engagement. The component is designed to establish visual hierarchy, communicate content value quickly, and integrate seamlessly with the overall page layout while maintaining responsiveness across devices.

## Project Structure
The Hero component resides in the components directory alongside other UI building blocks. It is integrated into the Home page, which orchestrates data fetching and passes the featured content to the Hero. Global styling and theming are centralized in the index.css file, while routing is handled by App.jsx.

```mermaid
graph TB
App["App.jsx<br/>Routing"] --> Home["Home.jsx<br/>Featured content selection"]
Home --> Hero["Hero.jsx<br/>Featured display"]
Hero --> HeroCSS["Hero.css<br/>Styling & animations"]
Home --> MovieGrid["MovieGrid.jsx<br/>Subsequent content sections"]
App --> Watch["Watch.jsx<br/>Call-to-action target"]
Hero --> API["api.js<br/>Content data"]
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [Home.jsx:7-79](file://src/pages/Home.jsx#L7-L79)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [Watch.jsx:37-196](file://src/pages/Watch.jsx#L37-L196)
- [api.js:115-136](file://src/services/api.js#L115-L136)

**Section sources**
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)
- [Home.jsx:7-79](file://src/pages/Home.jsx#L7-L79)
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [index.css:7-19](file://src/index.css#L7-L19)
- [Watch.jsx:37-196](file://src/pages/Watch.jsx#L37-L196)
- [api.js:115-136](file://src/services/api.js#L115-L136)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)

## Core Components
- Hero component: Renders the featured content with background imagery, metadata, and call-to-action buttons.
- Theming system: Centralized CSS variables define primary colors, backgrounds, and typography.
- Routing integration: Call-to-action links navigate to the Watch page, passing content context.

Key responsibilities:
- Background imagery handling with fade-in transition and fallbacks.
- Content overlay structure with title, metadata, description, and actions.
- Responsive design patterns across breakpoints.
- Integration with the Home page for featured content selection.

**Section sources**
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)
- [index.css:7-19](file://src/index.css#L7-L19)
- [Home.jsx:7-79](file://src/pages/Home.jsx#L7-L79)
- [App.jsx:11-28](file://src/App.jsx#L11-L28)

## Architecture Overview
The Hero component participates in a data-fetching pipeline orchestrated by the Home page. The Home page requests featured content from the API service and passes the first suitable item to the Hero. The Hero renders the content and exposes call-to-action buttons that route to the Watch page, carrying the selected movie context.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Home as "Home.jsx"
participant API as "api.js"
participant Hero as "Hero.jsx"
participant Router as "App.jsx"
participant Watch as "Watch.jsx"
Browser->>Home : Load "/"
Home->>API : getMovies(type, page)
API-->>Home : Featured content array
Home->>Hero : Pass featured movie prop
Hero-->>Browser : Render hero with background + overlay
Browser->>Hero : Click "Watch Now"
Hero->>Router : Navigate to "/watch/ : link"
Router->>Watch : Render Watch page with state
Watch-->>Browser : Display content details
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:115-136](file://src/services/api.js#L115-L136)
- [Hero.jsx:23-93](file://src/components/Hero.jsx#L23-L93)
- [App.jsx:16-24](file://src/App.jsx#L16-L24)
- [Watch.jsx:37-196](file://src/pages/Watch.jsx#L37-L196)

## Detailed Component Analysis

### Props Interface for Content Data
The Hero component expects a single prop representing the featured content object. The component normalizes various field names commonly returned by the API to ensure robust rendering.

- movie: Object containing the following optional fields
  - title or name: Display title
  - backdrop or background or image: Background image URL
  - description or overview or plot: Short description
  - rating or vote_average or rate: Numeric rating
  - year or release_date: Release year or date
  - duration or runtime: Duration string
  - link: Unique identifier for watch routing

Behavior:
- If movie is falsy, the component returns null.
- If any metadata field is missing, defaults are applied (empty string for text, zero for numeric).

Accessibility:
- Background image includes an alt attribute derived from the title.
- Action buttons are anchor elements with clear labels ("Watch Now", "More Information").

Integration:
- Call-to-action links construct a route parameter from the movie link and pass the movie object via React Router state.

**Section sources**
- [Hero.jsx:6-22](file://src/components/Hero.jsx#L6-L22)
- [Hero.jsx:13-13](file://src/components/Hero.jsx#L13-L13)
- [Hero.jsx:23-93](file://src/components/Hero.jsx#L23-L93)

### Background Imagery Handling
The Hero component renders a full-viewport background image with a smooth fade-in transition to prevent layout shifts and improve perceived performance. A gradient overlay ensures text readability against varying background images.

Implementation highlights:
- Background container holds the image and gradient.
- Image element uses a loaded class to trigger opacity transition.
- Gradient uses CSS variables for consistent theming.

Responsive behavior:
- Background image covers the viewport area with object-fit: cover.
- Overlay gradient adapts to dark theme for contrast.

**Section sources**
- [Hero.jsx:26-36](file://src/components/Hero.jsx#L26-L36)
- [Hero.css:17-27](file://src/components/Hero.css#L17-L27)
- [Hero.css:29-40](file://src/components/Hero.css#L29-L40)

### Content Overlay Structure
The content overlay is positioned at the bottom of the hero area and contains:
- Title: Large, bold typography with text shadow for readability.
- Metadata bar: Rating (star icon), year (calendar icon), and duration (clock icon) arranged horizontally with spacing.
- Description: Truncated to 200 characters with ellipsis for long synopses.
- Action buttons: Primary "Watch Now" and secondary "More Information" styled with global button classes.

Visual hierarchy:
- Title establishes prominence.
- Metadata provides quick context.
- Description offers concise summary.
- Buttons guide user action.

**Section sources**
- [Hero.jsx:41-89](file://src/components/Hero.jsx#L41-L89)
- [Hero.css:65-109](file://src/components/Hero.css#L65-L109)

### Call-to-Action Elements
Two primary actions are provided:
- Watch Now: Navigates to the Watch page with the movie passed as state.
- More Information: Provides access to the same watch route for detailed content.

Routing integration:
- Uses React Router Link with dynamic route parameters.
- Encodes the movie link to ensure safe URLs.
- Passes the movie object via state for downstream consumption.

**Section sources**
- [Hero.jsx:71-88](file://src/components/Hero.jsx#L71-L88)
- [App.jsx:22-22](file://src/App.jsx#L22-L22)
- [Watch.jsx:37-196](file://src/pages/Watch.jsx#L37-L196)

### Responsive Design Patterns
The Hero component implements a layered responsive strategy:
- Base: Full viewport height with minimum and maximum constraints.
- Breakpoints: Adjustments for tablet, mobile, and small mobile screens.
- Typography scaling: Title, description, and meta sizes adapt to screen width.
- Layout adjustments: Action buttons stack and resize appropriately.

Media queries:
- Tablet: Reduced hero height and scaled typography.
- Mobile: Further reduced height, compact description with line clamping, smaller buttons.
- Small mobile: Buttons become flexible with minimum widths to fit stacked layout.

**Section sources**
- [Hero.css:117-188](file://src/components/Hero.css#L117-L188)

### Visual Hierarchy Implementation
The Hero establishes visual hierarchy through:
- Background image with gradient overlay for depth.
- Bottom-aligned content with generous padding.
- Typographic scale: large title, medium description, small metadata.
- Iconography for metadata to improve scannability.
- Animated entrance for the content block.

Animation:
- Content fades in with upward motion for emphasis.

**Section sources**
- [Hero.css:42-63](file://src/components/Hero.css#L42-L63)
- [Hero.css:54-63](file://src/components/Hero.css#L54-L63)

### Styling Approaches
Global theming:
- CSS variables define primary color, background shades, and text colors.
- Button styles are shared across components for consistency.

Hero-specific styles:
- Absolute positioning for background and gradient.
- Flex alignment to place content at the bottom.
- Animations for content entrance and image loading.

Button styling:
- Global button classes are reused for primary and secondary actions.
- Hover effects and transitions enhance interactivity.

**Section sources**
- [index.css:7-19](file://src/index.css#L7-L19)
- [Hero.css:11-47](file://src/components/Hero.css#L11-L47)
- [Hero.css:111-114](file://src/components/Hero.css#L111-L114)
- [index.css:85-119](file://src/index.css#L85-L119)

### Integration with Overall Page Layout
The Hero is embedded within the Home page, which:
- Fetches featured content from the API service.
- Selects the first suitable item as the featured movie.
- Passes the item to the Hero component.

Subsequent sections:
- MovieGrid components render additional content below the Hero.
- The Home page applies negative margins and z-index to create a layered effect.

**Section sources**
- [Home.jsx:7-79](file://src/pages/Home.jsx#L7-L79)
- [Home.jsx:49-78](file://src/pages/Home.jsx#L49-L78)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)

### Examples of Hero Content Configuration
Typical content object fields:
- title: "The Movie Title"
- backdrop: "https://example.com/poster.jpg"
- description: "A compelling story about..."
- rating: 8.7
- year: "2024"
- duration: "2h 15m"
- link: "movie-link-id"

Fallback behavior:
- Missing fields are handled gracefully with defaults.
- If no backdrop is present, the background remains empty until a valid image is provided.

**Section sources**
- [Hero.jsx:15-21](file://src/components/Hero.jsx#L15-L21)
- [Hero.jsx:27-34](file://src/components/Hero.jsx#L27-L34)

### Accessibility Features
- Alt text on background image: Uses the title field for meaningful description.
- Semantic structure: Headings, paragraphs, and lists for content organization.
- Focusable elements: Buttons are keyboard accessible via anchor semantics.
- Color contrast: Gradient overlay and text shadows ensure readability against varied backgrounds.

**Section sources**
- [Hero.jsx:30-30](file://src/components/Hero.jsx#L30-L30)
- [Hero.css:69-70](file://src/components/Hero.css#L69-L70)

### Performance Optimization Techniques
- Lazy image loading: The image opacity transition prevents layout shifts and improves perceived performance.
- Minimal re-renders: The component conditionally renders only when movie data is available.
- Efficient metadata extraction: Normalization avoids repeated property checks.
- Responsive sizing: CSS media queries reduce layout thrashing across breakpoints.

**Section sources**
- [Hero.jsx:9-11](file://src/components/Hero.jsx#L9-L11)
- [Hero.jsx:28-34](file://src/components/Hero.jsx#L28-L34)
- [Hero.css:21-22](file://src/components/Hero.css#L21-L22)

## Dependency Analysis
The Hero component depends on:
- React for state and lifecycle.
- React Router for navigation.
- Lucide icons for metadata visuals.
- Global CSS variables for theming.
- API service for content data (via Home page).

```mermaid
graph LR
Hero["Hero.jsx"] --> React["React"]
Hero --> Router["React Router"]
Hero --> Icons["Lucide Icons"]
Hero --> CSS["Hero.css"]
Hero --> Theme["index.css Variables"]
Hero --> Home["Home.jsx"]
Home --> API["api.js"]
Home --> Hero
App["App.jsx"] --> Router
App --> Home
Watch["Watch.jsx"] --> Router
```

**Diagram sources**
- [Hero.jsx:1-4](file://src/components/Hero.jsx#L1-L4)
- [Hero.jsx:23-93](file://src/components/Hero.jsx#L23-L93)
- [Home.jsx:2-4](file://src/pages/Home.jsx#L2-L4)
- [App.jsx:16-24](file://src/App.jsx#L16-L24)
- [Watch.jsx:1-2](file://src/pages/Watch.jsx#L1-L2)
- [index.css:7-19](file://src/index.css#L7-L19)

**Section sources**
- [Hero.jsx:1-4](file://src/components/Hero.jsx#L1-L4)
- [Hero.jsx:23-93](file://src/components/Hero.jsx#L23-L93)
- [Home.jsx:2-4](file://src/pages/Home.jsx#L2-L4)
- [App.jsx:16-24](file://src/App.jsx#L16-L24)
- [Watch.jsx:1-2](file://src/pages/Watch.jsx#L1-L2)
- [index.css:7-19](file://src/index.css#L7-L19)

## Performance Considerations
- Background image optimization: Ensure images are appropriately sized and compressed for the hero viewport.
- CSS transitions: Keep opacity and transform transitions minimal to avoid layout thrashing.
- Responsive breakpoints: Use media queries judiciously to prevent excessive recalculations.
- Skeleton loading: While the Hero itself does not render skeletons, the surrounding MovieGrid demonstrates skeleton patterns that complement the hero experience.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing background image: Verify the backdrop field is populated; the component will render without a background if the field is empty.
- Truncated description: The description is limited to 200 characters; adjust API response or client-side truncation if needed.
- Navigation failures: Ensure the link field is present and properly encoded; confirm the Watch route exists.
- Styling inconsistencies: Confirm CSS variables are defined and Hero.css is included.

**Section sources**
- [Hero.jsx:16-16](file://src/components/Hero.jsx#L16-L16)
- [Hero.jsx:66-69](file://src/components/Hero.jsx#L66-L69)
- [Hero.jsx:72-84](file://src/components/Hero.jsx#L72-L84)
- [App.jsx:22-22](file://src/App.jsx#L22-L22)
- [index.css:7-19](file://src/index.css#L7-L19)

## Conclusion
The Hero component delivers a visually engaging, responsive showcase for featured content. Its layered design—background imagery with gradient overlay, metadata-driven content, and prominent call-to-action buttons—establishes clear visual hierarchy and drives user engagement. Integrated with the Home page and routing system, it forms a cohesive part of the application’s navigation and presentation strategy.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Props Reference
- movie: Object with optional fields for title, backdrop/background/image, description/overview/plot, rating/vote_average/rate, year/release_date, duration/runtime, link.

**Section sources**
- [Hero.jsx:6-22](file://src/components/Hero.jsx#L6-L22)

### Styling Variables
- Primary color, background shades, and text colors are defined as CSS variables in the global stylesheet.

**Section sources**
- [index.css:7-19](file://src/index.css#L7-L19)