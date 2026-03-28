# Component Architecture

<cite>
**Referenced Files in This Document**
- [main.jsx](file://src/main.jsx)
- [App.jsx](file://src/App.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Hero.jsx](file://src/components/Hero.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [api.js](file://src/services/api.js)
- [Navbar.css](file://src/components/Navbar.css)
- [Hero.css](file://src/components/Hero.css)
- [MovieGrid.css](file://src/components/MovieGrid.css)
- [MovieCard.css](file://src/components/MovieCard.css)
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
This document describes the component architecture of MovieStream, focusing on the hierarchical structure from the application entry point down to individual page components. It explains how presentational components (Navbar, Hero, MovieGrid, MovieCard) work with container components (pages) to deliver a responsive, data-driven streaming interface. The document also covers component composition patterns, prop passing strategies, lifecycle management, state sharing, and performance optimizations.

## Project Structure
The application follows a clear separation of concerns:
- Entry point initializes routing and renders the root App component.
- App defines routes and composes the Navbar with page-specific routes.
- Pages are container components that manage state and orchestrate data fetching via service APIs.
- Presentational components receive data via props and render UI consistently across pages.

```mermaid
graph TB
main["main.jsx<br/>Entry point"] --> app["App.jsx<br/>Routing and layout"]
app --> navbar["components/Navbar.jsx<br/>Navigation"]
app --> home["pages/Home.jsx<br/>Container"]
app --> movies["pages/Movies.jsx<br/>Container"]
app --> series["pages/Series.jsx<br/>Container"]
app --> categories["pages/Categories.jsx<br/>Container"]
app --> search["pages/Search.jsx<br/>Container"]
app --> watch["pages/Watch.jsx<br/>Container"]
home --> hero["components/Hero.jsx<br/>Presentational"]
home --> mg1["components/MovieGrid.jsx<br/>Presentational"]
movies --> mg2["components/MovieGrid.jsx"]
series --> mg3["components/MovieGrid.jsx"]
search --> mg4["components/MovieGrid.jsx"]
mg1 --> mc["components/MovieCard.jsx<br/>Presentational"]
mg2 --> mc
mg3 --> mc
mg4 --> mc
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)

## Core Components
- Presentational components:
  - Navbar: Handles navigation, search, and mobile menu toggles. Manages local state for search query, menu visibility, and search panel visibility.
  - Hero: Renders a prominent hero section with background image, metadata, and action buttons. Uses lazy loading and conditional rendering.
  - MovieGrid: Displays a responsive grid of items with skeleton loading, empty-state handling, and optional section titles.
  - MovieCard: Individual item card with overlay play button, rating, and metadata; supports lazy image loading and fallback images.
- Container components:
  - Home: Orchestrates fetching of featured content and multiple sections; passes data to Hero and MovieGrid.
  - Movies: Manages category tabs, pagination, and robust data normalization for diverse API responses.
  - Series: Similar to Movies but for series content.
  - Search: Integrates URL query params, paginates results, and normalizes API responses.
  - Watch: Parses dynamic route params, extracts JSON from mixed API responses, filters servers/downloads, and renders playback UI.

These components follow a clear separation of concerns: containers own state and side effects, while presentational components focus on rendering.

**Section sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

## Architecture Overview
The runtime flow begins at the entry point, which wraps the app in a hash router and renders App. App composes Navbar and routes to page components. Pages fetch data from services and pass it down to presentational components. The API service abstracts external calls and normalizes heterogeneous responses.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Main as "main.jsx"
participant App as "App.jsx"
participant Page as "Home.jsx"
participant Grid as "MovieGrid.jsx"
participant Card as "MovieCard.jsx"
participant API as "services/api.js"
Browser->>Main : Load application
Main->>App : Render with HashRouter
App->>Page : Mount route "/"
Page->>API : Fetch featured content
API-->>Page : Normalized data
Page->>Grid : Pass movies and loading state
Grid->>Card : Render list of cards
Card-->>Browser : Interactive UI
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:115-136](file://src/services/api.js#L115-L136)

## Detailed Component Analysis

### Entry Point and Routing
- main.jsx sets up the React root, StrictMode, HashRouter, and mounts App.
- App.jsx defines routes for Home, Movies, Series, Categories, Search, and Watch, and renders Navbar above the routed content.

```mermaid
flowchart TD
Start(["App mount"]) --> Navbar["Render Navbar"]
Navbar --> Routes["Define Routes"]
Routes --> HomeRoute["Route '/' -> Home"]
Routes --> MoviesRoute["Route '/movies' -> Movies"]
Routes --> SeriesRoute["Route '/series' -> Series"]
Routes --> CategoriesRoute["Route '/categories' -> Categories"]
Routes --> SearchRoute["Route '/search' -> Search"]
Routes --> WatchRoute["Route '/watch/:link' -> Watch"]
Routes --> NotFound["Route '*' -> NotFound"]
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)

### Navbar Component
- Purpose: Navigation, search, and mobile responsiveness.
- Local state: searchQuery, isMenuOpen, isSearchOpen.
- Behavior: Submits search form, navigates to search results, toggles menus, and integrates with Link components for internal navigation.

```mermaid
flowchart TD
Init["Navbar init"] --> State["Initialize state"]
State --> UI["Render desktop links + search"]
UI --> ToggleSearch["Toggle mobile search panel"]
UI --> ToggleMenu["Toggle mobile menu"]
UI --> Submit["Submit search form"]
Submit --> Navigate["Navigate to /search?q=query"]
```

**Diagram sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

**Section sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Navbar.css:1-221](file://src/components/Navbar.css#L1-L221)

### Hero Component
- Purpose: Prominent media showcase with background image, metadata, and CTA buttons.
- Lifecycle: Resets loaded state when movie prop changes; uses image onLoad to mark completion.
- Props: movie object with flexible field extraction for title, backdrop, description, rating, year, duration, link.

```mermaid
flowchart TD
Enter["Hero receives movie prop"] --> Reset["Reset loaded flag"]
Reset --> HasMovie{"Has movie?"}
HasMovie --> |No| Null["Return null"]
HasMovie --> |Yes| Extract["Extract title/backdrop/description/rating/year/duration/link"]
Extract --> Render["Render background + content + actions"]
```

**Diagram sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)

**Section sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [Hero.css:1-189](file://src/components/Hero.css#L1-L189)

### MovieGrid Component
- Purpose: Render a responsive grid of items with three modes:
  - Loading skeleton: renders placeholder cards.
  - Empty state: renders message when no results.
  - Normal mode: renders MovieCard items.
- Props: movies array, loading flag, title string, type string.

```mermaid
flowchart TD
Receive["Receive props"] --> Loading{"Loading?"}
Loading --> |Yes| Skeleton["Render skeleton grid"]
Loading --> |No| HasItems{"Has items?"}
HasItems --> |No| Empty["Render empty state"]
HasItems --> |Yes| Cards["Map to MovieCard items"]
```

**Diagram sources**
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

**Section sources**
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

### MovieCard Component
- Purpose: Individual item card with overlay play button, rating, and metadata.
- Behavior: Cleans titles, handles lazy loading, and provides fallback image on error.
- Props: movie object, type string.

```mermaid
flowchart TD
Receive["Receive movie prop"] --> Clean["Clean title"]
Clean --> Extract["Extract image/title/rating/year/link/id"]
Extract --> Render["Render card with overlay and metadata"]
```

**Diagram sources**
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [MovieCard.css:1-172](file://src/components/MovieCard.css#L1-L172)

**Section sources**
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [MovieCard.css:1-172](file://src/components/MovieCard.css#L1-L172)

### Home Container Component
- Purpose: Feature a single movie in Hero and display multiple sections of movies and series.
- State: featuredMovie, foreignMovies, arabicMovies, series, loading.
- Effect: Parallel fetch of multiple data sets, slice to limit, set first foreign as featured.

```mermaid
sequenceDiagram
participant Home as "Home.jsx"
participant API as "services/api.js"
participant Hero as "Hero.jsx"
participant Grid as "MovieGrid.jsx"
Home->>API : getMovies(foreign, 1)
Home->>API : getMovies(arabic, 1)
Home->>API : getSeries(agnbi, 1)
API-->>Home : Arrays of movies/series
Home->>Hero : Pass featured movie
Home->>Grid : Pass foreign/arabic/series lists
```

**Diagram sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [api.js:115-136](file://src/services/api.js#L115-L136)
- [api.js:138-159](file://src/services/api.js#L138-L159)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [api.js:115-136](file://src/services/api.js#L115-L136)
- [api.js:138-159](file://src/services/api.js#L138-L159)

### Movies Container Component
- Purpose: Display categorized movies with pagination and robust data normalization.
- State: activeCategory, movies, loading, page, hasMore.
- Effect: On category change, reset page and fetch; normalize API responses supporting arrays, objects with results, and stringified JSON.

```mermaid
flowchart TD
Init["Movies init"] --> SetCat["Set active category"]
SetCat --> Fetch["Fetch movies for category + page"]
Fetch --> Normalize{"Normalize response"}
Normalize --> Filter["Filter out episodes"]
Filter --> Asian["Apply extra filter for agnbi"]
Asian --> Update["Update movies or append"]
Update --> More{"Has more?"}
More --> |Yes| Ready["Enable load more"]
More --> |No| Done["Disable load more"]
```

**Diagram sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [api.js:115-136](file://src/services/api.js#L115-L136)

**Section sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [api.js:115-136](file://src/services/api.js#L115-L136)

### Series Container Component
- Purpose: Similar to Movies but for series with category tabs and pagination.
- State: activeCategory, series, loading, page, hasMore.
- Effect: On category change, reset page and fetch; update state accordingly.

```mermaid
sequenceDiagram
participant Series as "Series.jsx"
participant API as "services/api.js"
Series->>API : getSeries(category, page)
API-->>Series : Array of series
Series->>Series : Update state (replace or append)
```

**Diagram sources**
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [api.js:138-159](file://src/services/api.js#L138-L159)

**Section sources**
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [api.js:138-159](file://src/services/api.js#L138-L159)

### Search Container Component
- Purpose: Integrate URL query params, paginate results, and normalize API responses.
- State: searchParams, results, loading, page, hasMore, searchQuery.
- Effect: On query change, reset page and fetch; support multiple response shapes.

```mermaid
sequenceDiagram
participant Search as "Search.jsx"
participant Params as "useSearchParams"
participant API as "services/api.js"
Search->>Params : Get query param
Params-->>Search : q
Search->>API : searchContent(q, page)
API-->>Search : Results array/object
Search->>Search : Update results (replace or append)
```

**Diagram sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [api.js:92-113](file://src/services/api.js#L92-L113)

**Section sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [api.js:92-113](file://src/services/api.js#L92-L113)

### Watch Container Component
- Purpose: Parse route params, extract JSON from mixed API responses, filter servers/downloads, and render playback UI.
- State: data, loading.
- Effect: Decode link, fetch details, normalize response, select primary server, and open download links.

```mermaid
sequenceDiagram
participant Watch as "Watch.jsx"
participant API as "services/api.js"
Watch->>Watch : Decode link from params
Watch->>API : getContentDetails(link)
API-->>Watch : Mixed response (string/object/array)
Watch->>Watch : Extract JSON, normalize to array/object
Watch->>Watch : Filter servers/downloads
Watch-->>Watch : Render iframe + download buttons
```

**Diagram sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:161-181](file://src/services/api.js#L161-L181)

**Section sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:161-181](file://src/services/api.js#L161-L181)

## Dependency Analysis
- Component dependencies:
  - App depends on Navbar and page components.
  - Pages depend on presentational components (Hero, MovieGrid, MovieCard) and services (api.js).
  - Presentational components are leaf nodes with minimal dependencies.
- External dependencies:
  - react-router-dom for routing and navigation.
  - lucide-react for icons.
  - axios for HTTP requests.

```mermaid
graph LR
App["App.jsx"] --> Navbar["components/Navbar.jsx"]
App --> Home["pages/Home.jsx"]
App --> Movies["pages/Movies.jsx"]
App --> Series["pages/Series.jsx"]
App --> Categories["pages/Categories.jsx"]
App --> Search["pages/Search.jsx"]
App --> Watch["pages/Watch.jsx"]
Home --> Hero["components/Hero.jsx"]
Home --> MovieGrid["components/MovieGrid.jsx"]
Movies --> MovieGrid
Series --> MovieGrid
Search --> MovieGrid
MovieGrid --> MovieCard["components/MovieCard.jsx"]
Home --> API["services/api.js"]
Movies --> API
Series --> API
Search --> API
Watch --> API
```

**Diagram sources**
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:115-136](file://src/services/api.js#L115-L136)

**Section sources**
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:115-136](file://src/services/api.js#L115-L136)

## Performance Considerations
- Lazy loading:
  - MovieCard uses lazy loading for images and provides a fallback image on error.
  - Hero uses image onLoad to toggle a loaded class for smooth transitions.
- Skeleton loading:
  - MovieGrid renders skeleton placeholders during loading states to improve perceived performance.
- Responsive design:
  - CSS media queries adapt grids and typography for various screen sizes.
- Data normalization:
  - Services normalize heterogeneous API responses to arrays, reducing downstream branching.
- Pagination:
  - Pages implement incremental loading to avoid large payloads and improve interactivity.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- Search does not redirect:
  - Verify the search form submission triggers navigation to the search route with a query parameter.
  - Confirm the Navbar search handler updates state and navigates appropriately.
- Movies/series results appear empty:
  - Check the normalization logic in Movies/Series for filtering out episodes and applying category-specific filters.
  - Ensure hasMore logic aligns with API response lengths.
- Watch page shows no data:
  - Confirm the route parameter decoding and API response extraction steps.
  - Verify server filtering logic matches expected naming conventions.
- CORS errors:
  - Review the API service configuration for proxy usage and endpoint construction.

**Section sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Movies.jsx:91-107](file://src/pages/Movies.jsx#L91-L107)
- [Watch.jsx:42-64](file://src/pages/Watch.jsx#L42-L64)
- [api.js:5-207](file://src/services/api.js#L5-L207)

## Conclusion
MovieStream’s component architecture cleanly separates container and presentational concerns. Containers manage state, orchestrate data fetching, and pass normalized data to presentational components. The routing layer ensures predictable navigation, while the API service abstracts external data inconsistencies. The result is a maintainable, scalable, and performant streaming interface.