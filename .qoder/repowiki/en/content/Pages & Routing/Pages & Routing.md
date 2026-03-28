# Pages & Routing

<cite>
**Referenced Files in This Document**
- [App.jsx](file://src/App.jsx)
- [main.jsx](file://src/main.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [Hero.jsx](file://src/components/Hero.jsx)
- [api.js](file://src/services/api.js)
- [Home.css](file://src/pages/Home.css)
- [CategoryPage.css](file://src/pages/CategoryPage.css)
- [Navbar.css](file://src/components/Navbar.css)
- [MovieGrid.css](file://src/components/MovieGrid.css)
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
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
This document explains MovieStream’s page components and routing system. It covers each page component (Home, Movies, Series, Watch, Search, Categories), their responsibilities, data requirements, user interactions, and lifecycle. It also documents the React Router configuration, route definitions, navigation patterns, URL parameter handling, and integration with shared components. Responsive design considerations and UX patterns are addressed throughout.

## Project Structure
The application is a React SPA bootstrapped with Vite and uses React Router v6 with hash-based routing. Pages are organized under src/pages, shared UI components under src/components, and a centralized API service under src/services. The main entry renders a HashRouter around the app, enabling client-side routing without a backend server rewrite.

```mermaid
graph TB
A["main.jsx<br/>HashRouter"] --> B["App.jsx<br/>Routes + Route"]
B --> C["Home.jsx"]
B --> D["Movies.jsx"]
B --> E["Series.jsx"]
B --> F["Categories.jsx"]
B --> G["Search.jsx"]
B --> H["Watch.jsx (:link)"]
B --> I["404 Not Found"]
J["Navbar.jsx"] --> B
K["MovieGrid.jsx"] --> C
K --> D
K --> E
K --> G
L["Hero.jsx"] --> C
M["api.js"] --> C
M --> D
M --> E
M --> G
M --> H
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:11-42](file://src/App.jsx#L11-L42)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:11-42](file://src/App.jsx#L11-L42)
- [package.json:1-26](file://package.json#L1-L26)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

## Core Components
- App: Declares routes for Home, Movies, Series, Categories, Search, Watch, and a catch-all 404 page. Integrates Navbar at the top.
- main: Wraps the app in HashRouter so navigation works without server rewrites.
- Navbar: Provides global navigation links, inline desktop search, and mobile-friendly toggles for search and menu.
- MovieGrid: Reusable grid container for lists of movies/series with skeleton loaders and “no results” handling.
- Hero: Prominent hero banner for featured content with metadata and action buttons.

**Section sources**
- [App.jsx:11-42](file://src/App.jsx#L11-L42)
- [main.jsx:7-12](file://src/main.jsx#L7-L12)
- [Navbar.jsx:22-27](file://src/components/Navbar.jsx#L22-L27)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)

## Architecture Overview
The routing model uses HashRouter with hash-based URLs. Routes are static except for Watch, which accepts a URL parameter. Pages fetch data via the centralized API service, which normalizes heterogeneous API responses. Shared components encapsulate layout and presentation.

```mermaid
sequenceDiagram
participant U as "User"
participant N as "Navbar.jsx"
participant R as "React Router"
participant P as "Page Component"
participant S as "api.js"
U->>N : Click navigation link
N->>R : Navigate to route
R->>P : Render matched component
P->>S : Call service method (fetch data)
S-->>P : Normalized data
P-->>U : Render UI with data
```

**Diagram sources**
- [main.jsx:7-12](file://src/main.jsx#L7-L12)
- [App.jsx:16-24](file://src/App.jsx#L16-L24)
- [Navbar.jsx:22-27](file://src/components/Navbar.jsx#L22-L27)
- [api.js:93-181](file://src/services/api.js#L93-L181)

## Detailed Component Analysis

### Home Page
- Purpose: Featured content showcase with three curated grids (foreign movies, arabic movies, series).
- Lifecycle: On mount, fetches multiple data streams concurrently, normalizes arrays, selects a featured movie, and sets loading state.
- Data requirements: Foreign movies, arabic movies, and series endpoints; expects arrays or objects with a results field.
- User interactions: Uses Hero for featured content and MovieGrid for each section.
- Responsive UX: Hero content overlays with gradient; content sections positioned below hero with negative top offset.

```mermaid
flowchart TD
Start(["Mount Home"]) --> Fetch["Fetch foreign, arabic, series"]
Fetch --> Normalize["Normalize arrays"]
Normalize --> SetFeatured["Set first foreign as featured"]
SetFeatured --> Render["Render Hero + 3 MovieGrids"]
Render --> End(["Idle"])
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:184-205](file://src/services/api.js#L184-L205)

**Section sources**
- [Home.jsx:7-82](file://src/pages/Home.jsx#L7-L82)
- [Home.css:1-15](file://src/pages/Home.css#L1-L15)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)

### Movies Page
- Purpose: Browse categorized movies with tabs and pagination.
- Lifecycle: On category change, resets page to 1 and fetches first page. Supports “Load more” by incrementing page number.
- Data requirements: getMovies(type, page) returns normalized arrays; filters out items with an episode property to keep only movies.
- User interactions: Category tabs switch active category; “Load more” button triggers pagination.
- URL handling: No URL parameters; category stored in component state and persisted via localStorage from Categories page.

```mermaid
sequenceDiagram
participant U as "User"
participant T as "Category Tab"
participant P as "Movies.jsx"
participant S as "api.js : getMovies"
U->>T : Click category tab
T->>P : setActiveCategory(type)
P->>P : setPage(1)
P->>S : getMovies(type, 1)
S-->>P : movies[]
P-->>U : Render grid
U->>P : Click "Load more"
P->>S : getMovies(type, page+1)
S-->>P : movies[]
P-->>U : Append to existing list
```

**Diagram sources**
- [Movies.jsx:18-131](file://src/pages/Movies.jsx#L18-L131)
- [api.js:115-136](file://src/services/api.js#L115-L136)

**Section sources**
- [Movies.jsx:6-177](file://src/pages/Movies.jsx#L6-L177)
- [CategoryPage.css:1-77](file://src/pages/CategoryPage.css#L1-L77)

### Series Page
- Purpose: Browse categorized series with tabs and pagination.
- Lifecycle: Similar to Movies; switches category, resets page, paginates with “Load more.”
- Data requirements: getSeries(type, page) returns normalized arrays.
- User interactions: Category tabs and “Load more.”

```mermaid
sequenceDiagram
participant U as "User"
participant T as "Category Tab"
participant P as "Series.jsx"
participant S as "api.js : getSeries"
U->>T : Click category tab
T->>P : setActiveCategory(type)
P->>P : setPage(1)
P->>S : getSeries(type, 1)
S-->>P : series[]
P-->>U : Render grid
U->>P : Click "Load more"
P->>S : getSeries(type, page+1)
S-->>P : series[]
P-->>U : Append to existing list
```

**Diagram sources**
- [Series.jsx:18-55](file://src/pages/Series.jsx#L18-L55)
- [api.js:138-159](file://src/services/api.js#L138-L159)

**Section sources**
- [Series.jsx:6-99](file://src/pages/Series.jsx#L6-L99)
- [CategoryPage.css:1-77](file://src/pages/CategoryPage.css#L1-L77)

### Watch Page
- Purpose: Display content details and playback/download links.
- URL parameter: :link extracted from route; decoded and passed to getContentDetails.
- Data normalization: Handles strings containing JSON, arrays, or objects; filters servers to Forafile and extracts download links.
- User interactions: Renders a primary iframe player and a “Open in new window” button; lists downloadable links.

```mermaid
sequenceDiagram
participant U as "User"
participant R as "Route /watch/ : link"
participant W as "Watch.jsx"
participant S as "api.js : getContentDetails"
U->>R : Navigate to /watch/ : link
R->>W : useParams( : link)
W->>S : getContentDetails(decodedLink)
S-->>W : data (object/array/string)
W->>W : extractJsonFromResponse()
W->>W : filter servers/downloads
W-->>U : Render player + downloads
```

**Diagram sources**
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Watch.jsx:161-181](file://src/pages/Watch.jsx#L161-L181)
- [api.js:161-181](file://src/services/api.js#L161-L181)

**Section sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

### Search Page
- Purpose: Search content across the catalog with pagination.
- URL handling: Reads query from URL search params (?q=...); updates params on submit.
- Data requirements: searchContent(query, page) returns normalized arrays; supports nested results.
- User interactions: Submit form to update query; “Load more” to paginate.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Search.jsx"
participant R as "useSearchParams"
participant A as "api.js : searchContent"
U->>S : Enter query and submit
S->>R : setSearchParams({q})
R-->>S : query
S->>A : searchContent(q, 1)
A-->>S : results[]
S-->>U : Render grid
U->>S : Click "Load more"
S->>A : searchContent(q, page+1)
A-->>S : results[]
S-->>U : Append to existing list
```

**Diagram sources**
- [Search.jsx:8-69](file://src/pages/Search.jsx#L8-L69)
- [api.js:92-113](file://src/services/api.js#L92-L113)

**Section sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)

### Categories Page
- Purpose: Provide quick access to movie and series categories.
- Navigation pattern: Links to /movies and /series; stores selected category in localStorage for later use by Movies and Series pages.

**Section sources**
- [Categories.jsx:26-79](file://src/pages/Categories.jsx#L26-L79)

### Shared Components
- Navbar: Fixed header with logo, desktop navigation, inline search, and mobile-friendly alternatives. Uses useNavigate to push search queries into the URL.
- MovieGrid: Skeleton loader during loading, empty state handling, and responsive grid layout.
- Hero: Feature spotlight with backdrop image, metadata, and call-to-action buttons linking to Watch.

**Section sources**
- [Navbar.jsx:6-122](file://src/components/Navbar.jsx#L6-L122)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [Navbar.css:1-221](file://src/components/Navbar.css#L1-L221)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

## Dependency Analysis
- Routing: HashRouter in main.jsx; Routes and Route declarations in App.jsx; nested components render inside main content area.
- Navigation: Navbar.jsx uses Link and useNavigate to move between pages and inject search queries into the URL.
- Data layer: api.js centralizes HTTP calls, endpoint construction, and response normalization. Pages depend on api.js for all data needs.
- Shared components: MovieGrid and Hero are reused across pages to maintain consistent layout and UX.

```mermaid
graph LR
main["main.jsx"] --> App["App.jsx"]
App --> Home["Home.jsx"]
App --> Movies["Movies.jsx"]
App --> Series["Series.jsx"]
App --> Categories["Categories.jsx"]
App --> Search["Search.jsx"]
App --> Watch["Watch.jsx"]
Navbar["Navbar.jsx"] --> App
MovieGrid["MovieGrid.jsx"] --> Home
MovieGrid --> Movies
MovieGrid --> Series
MovieGrid --> Search
Hero["Hero.jsx"] --> Home
api["api.js"] --> Home
api --> Movies
api --> Series
api --> Search
api --> Watch
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:11-42](file://src/App.jsx#L11-L42)
- [Navbar.jsx:22-27](file://src/components/Navbar.jsx#L22-L27)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [api.js:115-181](file://src/services/api.js#L115-L181)

**Section sources**
- [App.jsx:11-42](file://src/App.jsx#L11-L42)
- [Navbar.jsx:22-27](file://src/components/Navbar.jsx#L22-L27)
- [api.js:115-181](file://src/services/api.js#L115-L181)

## Performance Considerations
- Parallel data fetching: Home uses Promise.all to fetch multiple datasets concurrently, reducing total load time.
- Pagination: Movies and Series pages implement incremental loading to avoid large payloads and improve perceived performance.
- Response normalization: api.js cleans inconsistent API responses (strings with embedded JSON, HTML noise) to reduce downstream complexity.
- Loading states: MovieGrid displays skeleton loaders while data is being fetched, improving perceived responsiveness.
- Lazy rendering: Hero defers rendering until featured movie data is available.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- 404 handling: A catch-all route renders a simple not-found component. Verify route order and ensure Watch’s dynamic segment does not collide with static routes.
- CORS and API errors: api.js includes a configurable proxy flag and fallbacks to direct API calls. If encountering CORS issues, enable proxy mode or run the Flask backend.
- Parameter decoding: Watch decodes the :link parameter before passing to the API. Ensure encoded links are properly handled.
- Search query persistence: Search reads the query from URL params and writes back on submit. Confirm setSearchParams usage and URL encoding.
- Responsive layout: CSS media queries adjust spacing, typography, and grid columns. Verify viewport sizes and breakpoints if layout appears off.

**Section sources**
- [App.jsx:30-39](file://src/App.jsx#L30-L39)
- [api.js:4-10](file://src/services/api.js#L4-L10)
- [Watch.jsx:42-64](file://src/pages/Watch.jsx#L42-L64)
- [Search.jsx:8-23](file://src/pages/Search.jsx#L8-L23)
- [Navbar.css:180-221](file://src/components/Navbar.css#L180-L221)
- [MovieGrid.css:30-55](file://src/components/MovieGrid.css#L30-L55)

## Conclusion
MovieStream’s routing and pages are structured around a clear separation of concerns: HashRouter manages navigation, App.jsx defines routes, and individual pages orchestrate data fetching and rendering. The shared components (Navbar, MovieGrid, Hero) provide consistent UX and layout. The API service abstracts response normalization and endpoint logic, simplifying page components. Pagination, responsive CSS, and skeleton loaders contribute to a smooth user experience across devices.