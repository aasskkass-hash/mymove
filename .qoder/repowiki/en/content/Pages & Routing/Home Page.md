# Home Page

<cite>
**Referenced Files in This Document**
- [Home.jsx](file://src/pages/Home.jsx)
- [Home.css](file://src/pages/Home.css)
- [Hero.jsx](file://src/components/Hero.jsx)
- [Hero.css](file://src/components/Hero.css)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieGrid.css](file://src/components/MovieGrid.css)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [MovieCard.css](file://src/components/MovieCard.css)
- [api.js](file://src/services/api.js)
- [App.jsx](file://src/App.jsx)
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
The Home page serves as the main landing page for the application, showcasing featured content and categorized collections of movies and series. It orchestrates data fetching from external APIs, manages loading states, and renders a hero section for featured content alongside responsive movie grids for foreign movies, arabic movies, and series. The component integrates with shared UI components (Hero and MovieGrid) and adheres to responsive design principles for optimal user experience across devices.

## Project Structure
The Home page is part of the pages module and relies on shared components and a centralized API service. The routing configuration mounts the Home page at the root route.

```mermaid
graph TB
subgraph "Pages"
Home["Home.jsx"]
end
subgraph "Components"
Hero["Hero.jsx"]
MovieGrid["MovieGrid.jsx"]
MovieCard["MovieCard.jsx"]
end
subgraph "Services"
API["api.js"]
end
subgraph "Routing"
App["App.jsx"]
end
Home --> Hero
Home --> MovieGrid
MovieGrid --> MovieCard
Home --> API
App --> Home
```

**Diagram sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)

## Core Components
- Home page: Manages state for featured content and categorized collections, executes parallel data fetching, and renders the hero and movie grids.
- Hero: Displays the featured movie with background image, metadata, description, and action buttons.
- MovieGrid: Renders a responsive grid of MovieCard items or a skeleton loader while loading, and handles empty states.
- MovieCard: Individual card representing a movie or series item with hover effects, ratings, and metadata.
- API service: Provides functions to fetch movies, series, and content details, with robust response parsing and error handling.

Key responsibilities:
- State management: Tracks featured movie, foreign movies, arabic movies, series, and loading state.
- Lifecycle: Uses useEffect to fetch data on mount.
- Parallel fetching: Executes three API calls concurrently to optimize load time.
- Rendering: Delegates to Hero and MovieGrid components for UI presentation.

**Section sources**
- [Home.jsx:7-82](file://src/pages/Home.jsx#L7-L82)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [MovieCard.jsx:5-74](file://src/components/MovieCard.jsx#L5-L74)
- [api.js:115-159](file://src/services/api.js#L115-L159)

## Architecture Overview
The Home page follows a unidirectional data flow:
- On mount, useEffect triggers a data-fetching routine.
- Parallel API calls resolve promises and populate state arrays.
- The component re-renders with Hero and MovieGrid receiving props.
- Shared components handle rendering and user interactions.

```mermaid
sequenceDiagram
participant User as "User"
participant Home as "Home.jsx"
participant API as "api.js"
participant Hero as "Hero.jsx"
participant Grid as "MovieGrid.jsx"
User->>Home : Navigate to "/"
Home->>Home : useEffect on mount
Home->>API : getMovies(type=foreign, page=1)
Home->>API : getMovies(type=arabic, page=1)
Home->>API : getSeries(type=agnbi, page=1)
API-->>Home : Foreign movies[]
API-->>Home : Arabic movies[]
API-->>Home : Series[]
Home->>Home : set state (featured, foreign, arabic, series)
Home->>Hero : Render with featured movie
Home->>Grid : Render foreign movies grid
Home->>Grid : Render arabic movies grid
Home->>Grid : Render series grid
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:115-159](file://src/services/api.js#L115-L159)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)

## Detailed Component Analysis

### Home Page Component
Responsibilities:
- Initialize state for featured movie, foreign movies, arabic movies, series, and loading flag.
- Execute parallel API calls using Promise.all to fetch foreign movies, arabic movies, and series.
- Normalize API responses to arrays and limit displayed items to 12 per category.
- Select the first foreign movie as the featured content.
- Manage loading lifecycle and error logging.
- Render Hero and three MovieGrid sections with appropriate titles and types.

State management patterns:
- useState for featuredMovie, foreignMovies, arabicMovies, series, and loading.
- useEffect with an empty dependency array to run once on mount.
- Conditional rendering based on loading state and presence of data.

Lifecycle:
- Mount -> fetch data -> update state -> render UI.

Error handling:
- Try/catch around data fetching; logs errors to console; ensures loading completes in finally.

Responsive design considerations:
- Delegated to MovieGrid and MovieCard components via CSS media queries.

Integration with shared components:
- Hero receives the featured movie object.
- MovieGrid receives movies array, loading flag, title, and type.

**Section sources**
- [Home.jsx:7-82](file://src/pages/Home.jsx#L7-L82)
- [Home.css:1-15](file://src/pages/Home.css#L1-L15)

#### Class Diagram: Home Page State and Props
```mermaid
classDiagram
class HomePage {
+state featuredMovie
+state foreignMovies
+state arabicMovies
+state series
+state loading
+useEffect(fetchData)
+render()
}
class Hero {
+props movie
+render()
}
class MovieGrid {
+props movies
+props loading
+props title
+props type
+render()
}
HomePage --> Hero : "renders"
HomePage --> MovieGrid : "renders 3 instances"
```

**Diagram sources**
- [Home.jsx:7-82](file://src/pages/Home.jsx#L7-L82)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)

### Hero Component
Responsibilities:
- Accepts a movie prop and renders a visually rich hero section.
- Handles lazy loading of background images with a smooth fade-in transition.
- Displays title, rating, year, duration, and a concise description.
- Provides primary and secondary action buttons linking to watch routes.

Loading state management:
- Resets loaded state when movie prop changes to ensure proper image transitions.

Responsive design:
- CSS defines viewport-relative heights and adjusts typography and spacing across breakpoints.

Accessibility and UX:
- Uses semantic headings and links with clear labels.
- Overlay gradient enhances readability of text against dynamic backgrounds.

**Section sources**
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)

#### Sequence Diagram: Hero Rendering Flow
```mermaid
sequenceDiagram
participant Home as "Home.jsx"
participant Hero as "Hero.jsx"
participant DOM as "DOM"
Home->>Hero : Pass movie prop
Hero->>Hero : useEffect(movie) reset loaded state
Hero->>DOM : Render background image with onLoad
DOM-->>Hero : Image loaded event
Hero->>Hero : setIsLoaded(true)
Hero->>DOM : Apply loaded class for fade-in
Hero->>DOM : Render title, meta, description, actions
```

**Diagram sources**
- [Hero.jsx:9-36](file://src/components/Hero.jsx#L9-L36)
- [Hero.jsx:27-34](file://src/components/Hero.jsx#L27-L34)

### MovieGrid Component
Responsibilities:
- Renders a section header and a responsive grid of MovieCard items.
- Displays a skeleton loader while loading is true.
- Shows a no-results message when the movies array is empty or undefined.
- Delegates individual cards to MovieCard with type context.

Responsive design:
- CSS Grid with auto-fill and minmax constraints adapts to screen size.
- Media queries adjust grid column count and gaps for tablets and phones.

**Section sources**
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

#### Flowchart: MovieGrid Rendering Logic
```mermaid
flowchart TD
Start(["Render MovieGrid"]) --> CheckLoading{"loading == true?"}
CheckLoading --> |Yes| Skeleton["Render skeleton cards"]
CheckLoading --> |No| CheckMovies{"movies present and not empty?"}
CheckMovies --> |No| NoResults["Render no-results message"]
CheckMovies --> |Yes| Cards["Map movies to MovieCard items"]
Skeleton --> End(["Done"])
NoResults --> End
Cards --> End
```

**Diagram sources**
- [MovieGrid.jsx:5-37](file://src/components/MovieGrid.jsx#L5-L37)

### MovieCard Component
Responsibilities:
- Displays a thumbnail, overlay play button, rating badge, and metadata.
- Cleans titles by removing common prefixes/suffixes for better readability.
- Provides a lazy-loaded fallback image and error handling for broken images.
- Links to the watch page with movie and type context.

Hover and interaction:
- Subtle elevation and scaling on hover with animated overlay and play button.

**Section sources**
- [MovieCard.jsx:5-74](file://src/components/MovieCard.jsx#L5-L74)
- [MovieCard.css:1-172](file://src/components/MovieCard.css#L1-L172)

## Dependency Analysis
The Home page depends on:
- Hero and MovieGrid for UI composition.
- API service for data fetching and normalization.
- React hooks for state and lifecycle management.

```mermaid
graph LR
Home["Home.jsx"] --> Hero["Hero.jsx"]
Home --> MovieGrid["MovieGrid.jsx"]
MovieGrid --> MovieCard["MovieCard.jsx"]
Home --> API["api.js"]
App["App.jsx"] --> Home
```

**Diagram sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [api.js:115-159](file://src/services/api.js#L115-L159)

## Performance Considerations
- Parallel API calls: Using Promise.all reduces total fetch time by executing foreign movies, arabic movies, and series requests concurrently.
- Lazy loading: MovieCard images use lazy loading to defer offscreen images, improving initial load performance.
- Skeleton loading: MovieGrid displays skeleton loaders during initial fetch to maintain perceived performance.
- Minimal re-renders: State updates are batched within the useEffect callback to avoid unnecessary intermediate renders.
- Image fallback: Error handling in MovieCard prevents broken image states and maintains layout stability.

## Troubleshooting Guide
Common issues and resolutions:
- CORS errors when accessing external API:
  - The API service includes a proxy configuration and a toggle to enable/disable it. If CORS fails, enable the proxy and ensure the Flask server is running.
  - Verify the USE_PROXY flag and CORS_PROXY endpoint in the API service.
- Empty or malformed API responses:
  - The API service attempts to extract JSON from mixed HTML/PHP responses. If parsing fails, the component falls back to empty arrays and logs errors.
- Hero image not loading:
  - Ensure the movie object contains a valid backdrop/background/image field. The Hero component sets a loaded class upon image load; verify network connectivity and image URLs.
- Movie grid not rendering:
  - Confirm that movies arrays are populated and not null/undefined. MovieGrid displays skeletons while loading and a no-results message when empty.
- Navigation to watch page:
  - Verify that the movie object includes a valid link and that the route parameter encoding is handled correctly.

**Section sources**
- [api.js:3-207](file://src/services/api.js#L3-L207)
- [Hero.jsx:27-34](file://src/components/Hero.jsx#L27-L34)
- [MovieGrid.jsx:5-37](file://src/components/MovieGrid.jsx#L5-L37)
- [MovieCard.jsx:37-40](file://src/components/MovieCard.jsx#L37-L40)

## Conclusion
The Home page provides a cohesive, responsive, and efficient landing experience by combining parallel data fetching, a prominent hero section, and modular, reusable UI components. Its state management and lifecycle patterns ensure smooth rendering and graceful handling of loading and error scenarios. The integration with shared components and the API service promotes maintainability and scalability.