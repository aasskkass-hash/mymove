# Styling & Theming

<cite>
**Referenced Files in This Document**
- [index.css](file://src/index.css)
- [App.css](file://src/App.css)
- [main.jsx](file://src/main.jsx)
- [index.html](file://index.html)
- [vite.config.js](file://vite.config.js)
- [App.jsx](file://src/App.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Navbar.css](file://src/components/Navbar.css)
- [Hero.jsx](file://src/components/Hero.jsx)
- [Hero.css](file://src/components/Hero.css)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [MovieCard.css](file://src/components/MovieCard.css)
- [MovieGrid.css](file://src/components/MovieGrid.css)
- [Home.jsx](file://src/pages/Home.jsx)
- [Home.css](file://src/pages/Home.css)
- [Categories.css](file://src/pages/Categories.css)
- [package.json](file://package.json)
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
This document describes MovieStream’s CSS architecture with a focus on modular styling, component-specific patterns, global theming via CSS custom properties, responsive design, animations, and performance considerations. It explains how styles are organized, applied, and optimized for cross-device compatibility in a React + Vite application.

## Project Structure
The styling system is organized around a small set of global styles and modular component-level styles:
- Global baseline and theme variables live in the global stylesheet.
- Each component owns its presentation via dedicated CSS files.
- Pages compose components and apply page-level layout and spacing.
- Animations and reusable utilities are centralized in the global stylesheet.

```mermaid
graph TB
subgraph "Global"
ICSS["src/index.css"]
ACSS["src/App.css"]
end
subgraph "Components"
NAV["src/components/Navbar.css"]
HERO["src/components/Hero.css"]
CARD["src/components/MovieCard.css"]
GRID["src/components/MovieGrid.css"]
end
subgraph "Pages"
HOME["src/pages/Home.css"]
CAT["src/pages/Categories.css"]
end
subgraph "Runtime"
MAIN["src/main.jsx"]
HTML["index.html"]
VITE["vite.config.js"]
end
MAIN --> ICSS
MAIN --> ACSS
MAIN --> NAV
MAIN --> HERO
MAIN --> CARD
MAIN --> GRID
MAIN --> HOME
MAIN --> CAT
HTML --> ICSS
VITE --> MAIN
```

**Diagram sources**
- [index.css:1-166](file://src/index.css#L1-L166)
- [App.css:1-42](file://src/App.css#L1-L42)
- [Navbar.css:1-221](file://src/components/Navbar.css#L1-L221)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)
- [MovieCard.css:1-172](file://src/components/MovieCard.css#L1-L172)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)
- [Home.css:1-15](file://src/pages/Home.css#L1-L15)
- [Categories.css:1-93](file://src/pages/Categories.css#L1-L93)
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [index.html:1-17](file://index.html#L1-L17)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

**Section sources**
- [index.css:1-166](file://src/index.css#L1-L166)
- [App.css:1-42](file://src/App.css#L1-L42)
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [index.html:1-17](file://index.html#L1-L17)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

## Core Components
- Global theme variables and utilities: Centralized in the global stylesheet, providing consistent colors, typography, and motion primitives.
- Component-specific styles: Each component encapsulates its layout, hover effects, and responsive breakpoints.
- Page-level composition: Pages orchestrate components and apply minimal layout adjustments.

Key global assets:
- CSS custom properties for theme tokens.
- Reusable button, container, and section-title utilities.
- Skeleton and fade-in animations.
- Scrollbar styling.

Responsive patterns:
- Media queries per component and globally for containers and typography.
- Flexible grids and aspect ratios for cards.

**Section sources**
- [index.css:7-19](file://src/index.css#L7-L19)
- [index.css:84-126](file://src/index.css#L84-L126)
- [index.css:156-166](file://src/index.css#L156-L166)
- [App.css:33-41](file://src/App.css#L33-L41)

## Architecture Overview
The runtime loads the global stylesheet first, followed by component styles via import statements inside React components. This ensures CSS custom properties are available globally while keeping component styles scoped to their modules.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant HTML as "index.html"
participant Main as "src/main.jsx"
participant App as "src/App.jsx"
participant Comp as "Component CSS (imported)"
participant Global as "src/index.css"
Browser->>HTML : Load HTML
HTML-->>Browser : <link> to Google Fonts, mount <div id="root"/>
Browser->>Main : Execute module
Main->>Global : Import global styles
Main->>App : Render App
App->>Comp : Render components
Comp->>Global : Use CSS variables and shared utilities
Note over Global,Comp : Component styles are bundled and applied after global baseline
```

**Diagram sources**
- [index.html:1-17](file://index.html#L1-L17)
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [index.css:1-166](file://src/index.css#L1-L166)

## Detailed Component Analysis

### Global Theme and Utilities
- Theme tokens: Primary brand color, dark backgrounds, text palette, borders, and gradient overlays.
- Typography: Body font stack and line height; section title accent.
- Interactive elements: Buttons with transitions and hover states.
- Motion: Shimmer skeleton loader and fade/scale animations.
- Scrollbar: WebKit scrollbar styling with theme-aware colors.

Responsive baseline:
- Container max widths and gutters.
- Section title sizing adjustments.

**Section sources**
- [index.css:7-19](file://src/index.css#L7-L19)
- [index.css:25-31](file://src/index.css#L25-L31)
- [index.css:84-126](file://src/index.css#L84-L126)
- [index.css:156-166](file://src/index.css#L156-L166)

### Navbar
- Fixed positioning with backdrop blur and gradient overlay.
- Desktop navigation links and search form with focus states.
- Mobile-first toggles for search and menu.
- Responsive breakpoint hides desktop elements and reveals mobile equivalents.

```mermaid
flowchart TD
Start(["Render Navbar"]) --> State["Track searchQuery, isMenuOpen, isSearchOpen"]
State --> Layout{"Viewport width"}
Layout --> |Desktop| Desktop["Show desktop links<br/>and search form"]
Layout --> |Mobile| Mobile["Hide desktop controls<br/>show toggles"]
Desktop --> Interactions["Handle search submit<br/>and hover states"]
Mobile --> Toggles["Toggle search/menus<br/>with controlled visibility"]
Interactions --> End(["Apply styles"])
Toggles --> End
```

**Diagram sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Navbar.css:1-221](file://src/components/Navbar.css#L1-L221)

**Section sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Navbar.jsx:22-27](file://src/components/Navbar.jsx#L22-L27)
- [Navbar.css:180-221](file://src/components/Navbar.css#L180-L221)

### Hero
- Full-viewport hero with background image and gradient overlay.
- Animated title, metadata, and description.
- Action buttons with hover scaling and shadow transitions.
- Responsive height, font sizes, and action wrapping.

```mermaid
sequenceDiagram
participant Hero as "Hero Component"
participant DOM as "Hero DOM"
participant CSS as "Hero CSS"
Hero->>DOM : Render background image and content
DOM->>CSS : Apply gradient overlay and animations
Hero->>DOM : Toggle loaded class on image load
CSS-->>DOM : Opacity transition and fadeInUp animation
DOM-->>Hero : Emit actions (watch/info)
```

**Diagram sources**
- [Hero.jsx:6-36](file://src/components/Hero.jsx#L6-L36)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)

**Section sources**
- [Hero.jsx:23-93](file://src/components/Hero.jsx#L23-L93)
- [Hero.css:116-189](file://src/components/Hero.css#L116-L189)

### MovieCard
- Aspect-ratio-preserving image container with overlay and play button.
- Hover zoom on image and reveal of overlay.
- Rating badge with star icon.
- Skeleton loading with shimmer animation.
- Responsive scaling and reduced hover intensity on smaller screens.

```mermaid
flowchart TD
Enter(["Hover MovieCard"]) --> Overlay["Overlay fade in"]
Overlay --> Zoom["Image scale up"]
Zoom --> ButtonScale["Play button scale in"]
ButtonScale --> Shadow["Box-shadow transition"]
Shadow --> Done(["Visual feedback complete"])
```

**Diagram sources**
- [MovieCard.jsx:26-70](file://src/components/MovieCard.jsx#L26-L70)
- [MovieCard.css:12-68](file://src/components/MovieCard.css#L12-L68)

**Section sources**
- [MovieCard.jsx:37-39](file://src/components/MovieCard.jsx#L37-L39)
- [MovieCard.css:119-146](file://src/components/MovieCard.css#L119-L146)
- [MovieCard.css:148-172](file://src/components/MovieCard.css#L148-L172)

### MovieGrid
- Responsive grid using auto-fill and minmax for flexible columns.
- Skeleton title placeholder for loading states.
- No-results messaging with muted text.
- Progressive reduction of gaps and column counts at narrower widths.

**Section sources**
- [MovieGrid.css:5-9](file://src/components/MovieGrid.css#L5-L9)
- [MovieGrid.css:11-18](file://src/components/MovieGrid.css#L11-L18)
- [MovieGrid.css:30-47](file://src/components/MovieGrid.css#L30-L47)
- [MovieGrid.css:49-55](file://src/components/MovieGrid.css#L49-L55)

### Home Page
- Background gradient for content sections to hide hero overlap.
- Negative top margin and z-index to position content behind hero.

**Section sources**
- [Home.jsx:49-77](file://src/pages/Home.jsx#L49-L77)
- [Home.css:1-15](file://src/pages/Home.css#L1-L15)

### Categories Page
- Grid of category cards with hover elevation and border highlight.
- Gradient-filled circular icon for each category.
- Responsive adjustments for card padding, icon size, and grid columns.

**Section sources**
- [Categories.css:11-15](file://src/pages/Categories.css#L11-L15)
- [Categories.css:17-36](file://src/pages/Categories.css#L17-L36)
- [Categories.css:62-93](file://src/pages/Categories.css#L62-L93)

## Dependency Analysis
- Component CSS imports are declared inside component files, ensuring bundling and runtime application order.
- Global styles are imported in the main entry point, guaranteeing theme availability before components render.
- Media queries are co-located with component styles, minimizing global cascade and improving maintainability.

```mermaid
graph LR
MAIN["src/main.jsx"] --> ICSS["src/index.css"]
APP["src/App.jsx"] --> ACSS["src/App.css"]
NAVCOMP["Navbar.jsx"] --> NAVCSS["Navbar.css"]
HEROCOMP["Hero.jsx"] --> HEROCSS["Hero.css"]
CARDCOMP["MovieCard.jsx"] --> CARDCSS["MovieCard.css"]
GRIDCOMP["MovieGrid.css"]
HOMECOMP["Home.jsx"] --> HOMECSS["Home.css"]
CATCOMP["Categories.css"]
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Navbar.jsx:1-4](file://src/components/Navbar.jsx#L1-L4)
- [Hero.jsx:1-4](file://src/components/Hero.jsx#L1-L4)
- [MovieCard.jsx:1-3](file://src/components/MovieCard.jsx#L1-L3)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)
- [Home.jsx:1-5](file://src/pages/Home.jsx#L1-L5)
- [Categories.css:1-93](file://src/pages/Categories.css#L1-L93)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:9-28](file://src/App.jsx#L9-L28)
- [Navbar.jsx:1-4](file://src/components/Navbar.jsx#L1-L4)
- [Hero.jsx:1-4](file://src/components/Hero.jsx#L1-L4)
- [MovieCard.jsx:1-3](file://src/components/MovieCard.jsx#L1-L3)

## Performance Considerations
- CSS custom properties enable theme updates without reprocessing stylesheets.
- Component-scoped imports reduce unused CSS and improve bundling.
- Skeleton loaders provide perceived performance during data fetches.
- Lazy image loading and fallback images minimize render-blocking resources.
- Minimal global styles and targeted media queries reduce repaint cost.

Recommendations:
- Keep component styles co-located with components to leverage bundler tree-shaking.
- Prefer CSS custom properties for theme tokens to avoid duplication.
- Use aspect-ratio and object-fit for predictable layouts and fewer layout shifts.
- Avoid heavy transforms on large elements; prefer subtle shadows and scale.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Missing fonts: Ensure Google Fonts link is present in the HTML head.
- Scrollbar visibility: Verify WebKit scrollbar selectors are not overridden by external styles.
- Responsive breakpoints: Confirm media queries match viewport sizes and component widths.
- Animation flicker: Ensure skeleton animations are applied before data loads and removed after hydration.
- Dark mode conflicts: Use CSS custom properties consistently to switch themes at the root level.

**Section sources**
- [index.html:8-10](file://index.html#L8-L10)
- [index.css:33-50](file://src/index/css#L33-L50)
- [index.css:52-82](file://src/index.css#L52-L82)
- [Hero.css:116-189](file://src/components/Hero.css#L116-L189)
- [MovieCard.css:119-146](file://src/components/MovieCard.css#L119-L146)

## Conclusion
MovieStream employs a modular, theme-driven CSS architecture with component-scoped styles and global utilities. CSS custom properties unify the theme, while responsive media queries ensure cross-device consistency. Skeleton loaders and subtle animations enhance UX. Following the outlined patterns and recommendations will keep the styling maintainable, performant, and adaptable.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices

### Color Scheme Reference
- Primary brand: Used for buttons, highlights, and interactive accents.
- Background palette: Dark base and card backgrounds for contrast.
- Text palette: High-contrast primary text and secondary/muted text for metadata.
- Borders and overlays: Subtle borders and gradient overlays for depth.

**Section sources**
- [index.css:7-19](file://src/index.css#L7-L19)

### Typography and Spacing Tokens
- Font family: Cairo with system fallbacks.
- Line height: Consistent baseline for readability.
- Container: Max-width and horizontal padding for content centers.
- Section spacing: Margins and paddings for page sections.

**Section sources**
- [index.css:25-31](file://src/index.css#L25-L31)
- [index.css:121-126](file://src/index.css#L121-L126)
- [Home.css:1-15](file://src/pages/Home.css#L1-L15)

### Animation and Interaction Patterns
- Shimmer: Skeleton loader animation for placeholders.
- Fade/scale: Page and card entrance animations.
- Hover: Smooth transitions for buttons, cards, and overlays.

**Section sources**
- [index.css:52-82](file://src/index.css#L52-L82)
- [Hero.css:54-63](file://src/components/Hero.css#L54-L63)
- [MovieCard.css:12-15](file://src/components/MovieCard.css#L12-L15)

### Build and Delivery Notes
- Vite dev server serves modules with React plugin.
- Global CSS is imported in the main entry point to ensure early application.
- HTML sets viewport and preconnects fonts for improved loading.

**Section sources**
- [vite.config.js:1-17](file://vite.config.js#L1-L17)
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [index.html:6-10](file://index.html#L6-L10)