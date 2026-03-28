# Components & UI

<cite>
**Referenced Files in This Document**
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Navbar.css](file://src/components/Navbar.css)
- [Hero.jsx](file://src/components/Hero.jsx)
- [Hero.css](file://src/components/Hero.css)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieGrid.css](file://src/components/MovieGrid.css)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [MovieCard.css](file://src/components/MovieCard.css)
- [App.jsx](file://src/App.jsx)
- [main.jsx](file://src/main.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [api.js](file://src/services/api.js)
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

## Introduction
This document describes the reusable UI components that compose MovieStream’s frontend: Navbar, Hero, MovieGrid, and MovieCard. It explains each component’s props, styling, functionality, composition patterns, state management, event handling, lifecycle, performance characteristics, and customization options. It also provides usage patterns and integration points with the routing and API layers.

## Project Structure
The application is a React SPA bootstrapped with Vite and uses react-router-dom for navigation. Components live under src/components, pages under src/pages, and shared services under src/services. The main entry initializes the router and renders the App shell, which mounts the Navbar and routes.

```mermaid
graph TB
Main["main.jsx<br/>Bootstraps app and HashRouter"] --> App["App.jsx<br/>Routes and Navbar"]
App --> Navbar["Navbar.jsx<br/>Navigation and search"]
App --> Routes["Routes<br/>Page components"]
Routes --> Home["Home.jsx<br/>Hero + MovieGrid sections"]
Routes --> Search["Search.jsx<br/>Search form + MovieGrid results"]
Home --> Hero["Hero.jsx<br/>Featured content"]
Home --> MovieGrid["MovieGrid.jsx<br/>Grid of MovieCard items"]
Search --> MovieGrid
MovieGrid --> MovieCard["MovieCard.jsx<br/>Individual item card"]
App --> API["api.js<br/>Axios wrapper + helpers"]
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [package.json:1-26](file://package.json#L1-L26)

## Core Components
This section documents the four primary UI components and how they work together.

- Navbar
  - Purpose: Fixed header with logo, desktop navigation links, search bar, and responsive mobile controls.
  - Props: None.
  - State: Local state for search query, mobile menu visibility, and mobile search visibility.
  - Events: Handles form submission to navigate to a search route with query param.
  - Styling: CSS-in-JS via external stylesheet with responsive breakpoints.
  - Composition: Used at the top of the App shell; integrates with react-router Link and useNavigate.

- Hero
  - Purpose: Full-viewport hero banner showcasing featured content with background image, gradient overlay, metadata, and action buttons.
  - Props: movie (object with flexible keys).
  - State: Tracks image load state to apply loaded class for fade-in.
  - Lifecycle: Resets loaded state when movie prop changes; returns null if no movie.
  - Styling: CSS-in-JS with responsive typography and animations.
  - Composition: Rendered on Home page; navigates to Watch page with movie state.

- MovieGrid
  - Purpose: Container for lists of media items with skeleton loading, empty state, and responsive grid layout.
  - Props: movies (array), loading (boolean), title (string), type (string).
  - State: None; delegates rendering to MovieCard children.
  - Composition: Renders skeleton cards while loading; renders empty message when no items; otherwise maps to MovieCard.

- MovieCard
  - Purpose: Individual media item card with lazy-loaded image, hover overlay, rating badge, and metadata.
  - Props: movie (object), type (string).
  - State: None; performs local cleanup of titles and safe fallbacks for images.
  - Styling: CSS-in-JS with hover effects, skeleton placeholders, and responsive adjustments.
  - Composition: Consumed by MovieGrid; navigates to Watch page with movie and type state.

**Section sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

## Architecture Overview
The Navbar is mounted at the top of the App shell and remains fixed. Pages (Home, Search) render content below the navbar. Home composes Hero and multiple MovieGrid sections. Search composes a search form and a MovieGrid of results. MovieGrid composes MovieCard instances. All components rely on react-router for navigation and on api.js for data fetching.

```mermaid
sequenceDiagram
participant U as "User"
participant N as "Navbar.jsx"
participant R as "react-router-dom"
participant H as "Home.jsx"
participant HG as "Hero.jsx"
participant MG as "MovieGrid.jsx"
participant MC as "MovieCard.jsx"
participant API as "api.js"
U->>N : Submit search form
N->>R : Navigate to "/search?q=..."
R-->>H : Render Home page
H->>API : Fetch featured + sections
API-->>H : Data arrays
H->>HG : Pass featured movie
H->>MG : Pass section movies + loading
MG->>MC : Render cards with movie + type
U->>MC : Click card
MC->>R : Navigate to "/watch/ : link" with state
```

**Diagram sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Hero.jsx:23-93](file://src/components/Hero.jsx#L23-L93)
- [MovieGrid.jsx:4-54](file://src/components/MovieGrid.jsx#L4-L54)
- [MovieCard.jsx:26-70](file://src/components/MovieCard.jsx#L26-L70)
- [api.js:93-159](file://src/services/api.js#L93-L159)

## Detailed Component Analysis

### Navbar
- Responsibilities
  - Provides site branding and navigation links.
  - Implements desktop search bar and mobile search toggle.
  - Manages mobile menu visibility and closes on link click.
  - Navigates to search route with query parameter on submit.

- Props
  - None.

- State
  - searchQuery: Controlled input value.
  - isMenuOpen: Controls mobile menu visibility.
  - isSearchOpen: Controls mobile search panel visibility.

- Event Handling
  - handleSearch: Prevents default form submission, validates query, navigates to search route, clears inputs, and collapses panels.

- Styling
  - Uses CSS variables for theme tokens.
  - Responsive design with media queries for desktop vs mobile.
  - Backdrop blur and gradient for fixed header.

- Composition
  - Integrated at the top of App shell.
  - Uses Lucide icons and react-router Link for navigation.

- Lifecycle
  - No lifecycle hooks; relies on react-router for navigation.

- Customization Options
  - Add/remove nav links by editing navLinks array.
  - Adjust breakpoints and styles in Navbar.css.

- Usage Patterns
  - Place Navbar at the top of App shell.
  - Ensure react-router is initialized with HashRouter.

**Section sources**
- [Navbar.jsx:6-122](file://src/components/Navbar.jsx#L6-L122)
- [Navbar.css:1-221](file://src/components/Navbar.css#L1-L221)
- [main.jsx:7-12](file://src/main.jsx#L7-L12)

### Hero
- Responsibilities
  - Displays a featured movie or show with background image, gradient overlay, title, rating/year/duration badges, and action buttons.
  - Handles image load state to prevent flicker.

- Props
  - movie: Object with flexible keys for title, backdrop/background/image, description/overview/plot, rating/vote_average/rate, year/release_date, duration/runtime, link/url.

- State
  - isLoaded: Boolean indicating background image load completion.

- Lifecycle
  - Resets isLoaded when movie prop changes; returns null if no movie.

- Event Handling
  - None.

- Styling
  - Responsive hero height and typography.
  - Fade-in animation for background image.
  - Gradient overlay for readability.

- Composition
  - Rendered on Home page.
  - Links to Watch page with movie state.

- Customization Options
  - Modify meta badges and actions.
  - Adjust responsive breakpoints and animations.

- Usage Patterns
  - Pass a single movie object from Home page.
  - Ensure movie has sufficient fields for display.

**Section sources**
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)
- [Home.jsx:52](file://src/pages/Home.jsx#L52)

### MovieGrid
- Responsibilities
  - Renders a responsive grid of MovieCard items.
  - Shows skeleton loaders during initial loading.
  - Displays empty state when no results.

- Props
  - movies: Array of media items.
  - loading: Boolean to switch to skeleton view.
  - title: Optional section title.
  - type: String passed to MovieCard (e.g., "movie" or "series").

- State
  - None.

- Composition
  - Maps movies to MovieCard with safe key selection (id or link or index).

- Styling
  - CSS Grid with auto-fill and minmax sizing.
  - Responsive grid columns and gaps.
  - Skeleton placeholders for loading.

- Customization Options
  - Adjust grid template columns and gaps.
  - Change skeleton visuals.

- Usage Patterns
  - Use on Home page for sections and on Search page for results.
  - Pass loading state from parent page.

**Section sources**
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

### MovieCard
- Responsibilities
  - Renders a single media item with image, hover overlay, play button, rating badge, and metadata.
  - Performs basic title cleaning and safe fallbacks for missing data.

- Props
  - movie: Object with flexible keys for title/name, image/poster/thumbnail, rating/vote_average/rate, year/release_date, duration/runtime, link/url/id.
  - type: String passed to Watch page state.

- State
  - None.

- Styling
  - Hover scaling and shadow transitions.
  - Overlay with centered play button.
  - Rating badge with star icon.
  - Responsive adjustments and skeleton placeholders.

- Composition
  - Consumed by MovieGrid.
  - Navigates to Watch page with movie and type state.

- Customization Options
  - Modify hover effects and overlay styles.
  - Adjust rating and metadata display.

- Usage Patterns
  - Pass individual movie objects from parent page or API response.
  - Ensure movie has required fields for display.

**Section sources**
- [MovieCard.jsx:5-74](file://src/components/MovieCard.jsx#L5-L74)
- [MovieCard.css:1-172](file://src/components/MovieCard.css#L1-L172)

## Dependency Analysis
- Runtime Dependencies
  - React, react-dom, react-router-dom, axios, lucide-react.
- Internal Dependencies
  - Navbar depends on react-router Link/useNavigate and Lucide icons.
  - Hero depends on react-router Link and Lucide icons.
  - MovieGrid depends on MovieCard and MovieGrid.css.
  - MovieCard depends on react-router Link and Lucide icons.
  - App mounts Navbar and routes; Home and Search import Hero and MovieGrid.
  - API service wraps axios and exposes helpers for search/movies/series.

```mermaid
graph LR
Pkg["package.json<br/>Dependencies"] --> React["react"]
Pkg --> Router["react-router-dom"]
Pkg --> Axios["axios"]
Pkg --> Icons["lucide-react"]
App["App.jsx"] --> Navbar["Navbar.jsx"]
App --> Routes["Routes"]
Routes --> Home["Home.jsx"]
Routes --> Search["Search.jsx"]
Home --> Hero["Hero.jsx"]
Home --> MovieGrid["MovieGrid.jsx"]
MovieGrid --> MovieCard["MovieCard.jsx"]
Home --> API["api.js"]
Search --> API
Navbar --> Router
Hero --> Router
MovieCard --> Router
MovieGrid --> MovieCard
```

**Diagram sources**
- [package.json:11-24](file://package.json#L11-L24)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Navbar.jsx:1-4](file://src/components/Navbar.jsx#L1-L4)
- [Hero.jsx:1-4](file://src/components/Hero.jsx#L1-L4)
- [MovieCard.jsx:1-3](file://src/components/MovieCard.jsx#L1-L3)
- [MovieGrid.jsx:1](file://src/components/MovieGrid.jsx#L1)
- [api.js:1-1](file://src/services/api.js#L1-L1)

**Section sources**
- [package.json:11-24](file://package.json#L11-L24)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:12-18](file://src/services/api.js#L12-L18)

## Performance Considerations
- Lazy loading and skeleton UI
  - MovieGrid switches to skeleton placeholders during loading to improve perceived performance.
  - MovieCard uses lazy loading on images and a fallback image on error.
- Image optimization
  - Hero background image fades in after load to avoid FOUC.
  - MovieCard overlays and hover transforms are GPU-friendly with minimal repaint cost.
- Responsive design
  - CSS Grid adjusts columns and gaps per breakpoint to reduce layout thrashing.
- Network efficiency
  - API service consolidates multiple requests using Promise.all on Home.
  - Search supports pagination to avoid large payloads.
- Router and navigation
  - HashRouter avoids server-side routing concerns and simplifies deployment.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Search does nothing
  - Ensure Navbar search form submits and navigates to the search route with a query parameter.
  - Verify Search page reads the query param and triggers fetchResults.
  - Confirm API searchContent returns results and handles different response shapes.

- Images not loading
  - MovieCard sets a fallback image on error and uses lazy loading.
  - Hero background image applies a loaded class after load; ensure movie has a valid backdrop field.

- Responsive layout issues
  - Check CSS media queries in Navbar.css, Hero.css, MovieGrid.css, and MovieCard.css.
  - Verify grid-template-columns and gaps adjust appropriately for screen sizes.

- Navigation not working
  - Confirm HashRouter is initialized in main.jsx.
  - Ensure routes in App.jsx match the paths used by components.

**Section sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Search.jsx:18-70](file://src/pages/Search.jsx#L18-L70)
- [MovieCard.jsx:37-39](file://src/components/MovieCard.jsx#L37-L39)
- [Hero.jsx:28-34](file://src/components/Hero.jsx#L28-L34)
- [main.jsx:7-12](file://src/main.jsx#L7-L12)
- [App.jsx:16-24](file://src/App.jsx#L16-L24)

## Conclusion
The Navbar, Hero, MovieGrid, and MovieCard components form a cohesive UI layer for MovieStream. They are designed with clear separation of concerns, responsive styling, and efficient data handling. Their composition enables scalable page layouts, while their props and state management keep them flexible and reusable across pages like Home and Search.