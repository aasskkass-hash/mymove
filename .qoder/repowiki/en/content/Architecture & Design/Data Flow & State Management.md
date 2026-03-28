# Data Flow & State Management

<cite>
**Referenced Files in This Document**
- [main.jsx](file://src/main.jsx)
- [App.jsx](file://src/App.jsx)
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Hero.jsx](file://src/components/Hero.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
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
This document explains MovieStream’s data flow and state management patterns. It traces unidirectional data movement from external API calls through the service layer to component state updates. It documents React hooks usage (useState, useEffect, useSearchParams, useParams), data fetching strategies, loading/error handling, and caching considerations. It also covers prop passing, navigation-driven state synchronization, and performance optimizations such as memoization and lazy loading.

## Project Structure
The application is a React SPA bootstrapped with Vite and routed via react-router-dom. The service layer encapsulates API communication and response normalization. Pages orchestrate data fetching and state updates, while components render UI and pass props downstream.

```mermaid
graph TB
Root["src/main.jsx<br/>Bootstraps app"] --> Router["src/App.jsx<br/>Defines routes"]
Router --> Pages["Pages:<br/>Home, Movies, Search, Watch, Categories"]
Pages --> Services["src/services/api.js<br/>Axios client + API helpers"]
Pages --> Components["Components:<br/>Hero, MovieGrid, MovieCard, Navbar"]
Components --> Router
Services --> External["External API<br/>https://api.dfkz.xo.je/egydead"]
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [package.json:1-26](file://package.json#L1-L26)

## Core Components
- Service Layer (api.js): Provides typed API helpers for search, movies, series, and content details. Includes robust response extraction and normalization to ensure consistent data shapes across heterogeneous API responses.
- Pages: Orchestrate data fetching and state updates using React hooks. They define loading states, pagination, and error handling.
- Components: Presentational and small stateful components that receive normalized data via props. They focus on rendering and minimal local UI state.

Key patterns:
- Unidirectional data flow: External API → Service helpers → Page state setters → Component props.
- Centralized error handling: Catch and log errors; return safe defaults to prevent crashes.
- Loading states: Controlled booleans to render skeletons or empty states.
- Pagination: Page number increments trigger new fetches; results append or replace depending on page.

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

## Architecture Overview
The system follows a unidirectional data flow:
- Entry point initializes routing and renders the App shell.
- Routes mount page components.
- Pages call service helpers to fetch data.
- Services normalize responses and return arrays/objects.
- Pages update state and pass data down to components.
- Components render UI and may trigger navigation/state changes.

```mermaid
sequenceDiagram
participant Browser as "Browser"
participant Router as "HashRouter"
participant Page as "Page Component"
participant API as "Service API"
participant External as "External API"
Browser->>Router : Navigate to route
Router->>Page : Render page
Page->>API : Call helper (e.g., getMovies/getSeries/searchContent)
API->>External : HTTP GET with optional proxy
External-->>API : Response (HTML + JSON or JSON)
API-->>Page : Normalized data (array/object)
Page->>Page : setState(...) and pass props
Page-->>Browser : Render UI with data
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)

## Detailed Component Analysis

### Service Layer: api.js
Responsibilities:
- Configure Axios client with timeouts and headers.
- Provide helpers for search, movies, series, and content details.
- Normalize responses by extracting JSON from mixed HTML/JSON payloads.
- Support optional CORS proxy and direct API calls.

Patterns:
- Response extraction: Attempt to locate JSON object/array bounds and parse safely.
- Parallel fetching: Feature content uses Promise.all to reduce latency.
- Safe defaults: Return empty arrays or nulls on error to avoid undefined behavior.

```mermaid
flowchart TD
Start(["Call API Helper"]) --> BuildURL["Build URL<br/>with proxy or direct"]
BuildURL --> Request["HTTP GET via Axios"]
Request --> Response["Receive Response"]
Response --> Extract["extractJsonFromResponse()"]
Extract --> Shape{"Array/Object/Null?"}
Shape --> |Array| ReturnArray["Return normalized array"]
Shape --> |Object| ReturnObject["Return object"]
Shape --> |Other| Fallback["Return fallback/default"]
ReturnArray --> End(["Resolved"])
ReturnObject --> End
Fallback --> End
```

**Diagram sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)

### Page: Home.jsx
Responsibilities:
- Fetch featured content and multiple movie/series lists.
- Manage loading state and set the featured movie.
- Pass data to Hero and MovieGrid components.

Patterns:
- useEffect with empty dependency runs on mount.
- Promise.all to parallelize requests.
- Slice arrays to limit initial render sets.
- Conditional rendering based on loading state.

```mermaid
sequenceDiagram
participant Home as "Home Page"
participant API as "Service API"
Home->>API : getMovies(type=foreign, page=1)
Home->>API : getMovies(type=arabic, page=1)
Home->>API : getSeries(type=agnbi, page=1)
API-->>Home : Foreign/Arabic/Movies arrays
Home->>Home : setState(...) and setFeaturedMovie
Home-->>Hero : Prop movie
Home-->>MovieGrid : Props movies/loading/title/type
```

**Diagram sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [api.js:184-205](file://src/services/api.js#L184-L205)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)

### Page: Movies.jsx
Responsibilities:
- Manage active category, pagination, and results.
- Normalize diverse API response formats.
- Filter out episodes and apply category-specific filters.
- Append new pages to existing results.

Patterns:
- useEffect on activeCategory triggers refetch.
- fetchMovies handles data extraction and filtering.
- loadMore increments page and appends results.
- hasMore controls “Load more” visibility.

```mermaid
flowchart TD
Init["Mount Movies Page"] --> SetCat["Set activeCategory"]
SetCat --> Fetch["fetchMovies(category, page)"]
Fetch --> Normalize["Normalize response<br/>Array/Object/results/movies"]
Normalize --> Filter["Filter out episodes<br/>and apply category rules"]
Filter --> Update["setState(movies/page/hasMore)"]
Update --> UI["Render MovieGrid"]
UI --> LoadMore{"hasMore?"}
LoadMore --> |Yes| NextPage["Increment page and fetch again"]
LoadMore --> |No| Done["Stop"]
```

**Diagram sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [api.js:116-159](file://src/services/api.js#L116-L159)

**Section sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)

### Page: Search.jsx
Responsibilities:
- Read query from URL search params.
- Fetch paginated search results.
- Merge results across pages.

Patterns:
- useSearchParams for reactive query updates.
- fetchResults handles multiple response shapes.
- loadMore appends results for infinite scroll.

```mermaid
sequenceDiagram
participant Nav as "Navbar/Search"
participant Search as "Search Page"
participant API as "Service API"
Nav->>Search : Update URL q param
Search->>Search : useEffect([query])
Search->>API : searchContent(query, page)
API-->>Search : Results array/object
Search->>Search : setState(results/page/hasMore)
Search-->>MovieGrid : Props movies/loading
```

**Diagram sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [api.js:93-113](file://src/services/api.js#L93-L113)

**Section sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

### Page: Watch.jsx
Responsibilities:
- Decode route param and fetch content details.
- Normalize response to extract JSON and servers/downloads.
- Filter servers to preferred provider and open in iframe/new tab.

Patterns:
- useEffect on link param ensures fetch on route change.
- extractJsonFromResponse mirrors service-level normalization.
- normalizeArray converts object or array to array for rendering.

```mermaid
sequenceDiagram
participant Router as "Router"
participant Watch as "Watch Page"
participant API as "Service API"
Router->>Watch : Route params ( : link)
Watch->>API : getContentDetails(link)
API-->>Watch : Mixed HTML/JSON
Watch->>Watch : extractJsonFromResponse()
Watch->>Watch : normalizeArray(servers/downloads)
Watch-->>Browser : Render iframe + download links
```

**Diagram sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:162-181](file://src/services/api.js#L162-L181)

**Section sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

### Components: Hero, MovieGrid, MovieCard
- Hero: Receives a single movie object, manages image load state, and renders action buttons linking to watch page.
- MovieGrid: Renders skeleton loaders during loading, empty state when no results, or grid of cards.
- MovieCard: Receives normalized movie data, cleans titles, lazy-loads images, and navigates to watch page with state.

Patterns:
- Props carry data down the tree; minimal local state for UI effects.
- Lazy loading improves initial render performance.
- Link state carries context to target page for seamless UX.

```mermaid
classDiagram
class Hero {
+prop movie
+useEffect on movie
+renders backdrop/title/meta/actions
}
class MovieGrid {
+prop movies
+prop loading
+prop title
+prop type
+renders skeleton/no-results/grid
}
class MovieCard {
+prop movie
+prop type
+lazy-load image
+cleanTitle()
+navigate to Watch
}
Hero --> MovieGrid : "props"
MovieGrid --> MovieCard : "maps movies"
```

**Diagram sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

**Section sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

### Navigation and State Synchronization
- Navbar captures search queries and navigates to Search route, closing menus/search overlays.
- Hero and MovieCard use Link to navigate to Watch with state carrying the selected item.
- Categories page stores selected category in localStorage and navigates to Movies/Series.

```mermaid
sequenceDiagram
participant User as "User"
participant Navbar as "Navbar"
participant Router as "Router"
participant Search as "Search Page"
User->>Navbar : Enter query
Navbar->>Router : navigate(/search?q=...)
Router->>Search : Render Search
Search->>Search : useEffect([query]) -> fetchResults()
```

**Diagram sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)

**Section sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)

## Dependency Analysis
External libraries:
- react, react-dom: UI framework and renderer.
- react-router-dom: Routing and navigation.
- axios: HTTP client for API calls.
- lucide-react: Icons.
- react-player: Optional media player (present in dependencies but not used in current code).

Internal dependencies:
- Pages depend on api.js helpers and components.
- Components depend on react-router-dom for navigation and icons.

```mermaid
graph LR
React["react"] --- App["App.jsx"]
ReactDOM["react-dom"] --- App
Router["react-router-dom"] --- App
Axios["axios"] --- API["api.js"]
Icons["lucide-react"] --- Components["Hero, MovieCard, Navbar"]
App --- Pages["Home, Movies, Search, Watch, Categories"]
Pages --- API
Pages --- Components
Components --- Router
```

**Diagram sources**
- [package.json:11-17](file://package.json#L11-L17)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)

## Performance Considerations
- Memoization
  - Use useMemo around expensive derived computations in pages or components to avoid recalculating on every render.
  - Example pattern: Wrap filtered or mapped arrays computed from large datasets.
- Lazy Loading
  - MovieCard uses lazy loading for images to defer network and decoding work until needed.
  - Skeleton loaders in MovieGrid reduce perceived load time during initial fetches.
- Parallel Fetching
  - Home uses Promise.all to fetch multiple lists concurrently, reducing total latency.
- Pagination
  - Incremental loading appends results, avoiding re-fetching previous pages.
- Caching
  - There is no explicit in-memory cache in the current code. Consider adding a lightweight cache keyed by route/query to avoid redundant network calls for identical requests.
- Rendering
  - Prefer virtualized lists for very long result sets to limit DOM nodes.
  - Keep components pure and minimize re-renders by passing stable references where possible.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- CORS Errors
  - The service supports a proxy toggle. Enable proxy mode or run the Flask backend to avoid CORS.
  - Verify USE_PROXY flag and CORS_PROXY URL.
- Unexpected HTML/JSON Responses
  - The service includes extractJsonFromResponse to isolate JSON blocks. If parsing fails, confirm the API response shape and adjust extraction logic.
- Empty or Incorrect Results
  - Pages normalize results and filter data. Verify that the extracted arrays contain expected fields (e.g., title, link).
- Loading States
  - Ensure loading flags are toggled in finally blocks after fetch attempts.
- Route Params
  - Watch decodes the link param; ensure the URL encodes special characters properly.

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

## Conclusion
MovieStream implements a clear, unidirectional data flow: external APIs feed normalized data through service helpers into page-level state, which is passed down to components. React hooks manage lifecycle and state transitions, with loading and error handling integrated across pages. Performance is improved through parallel fetching, lazy loading, and skeleton UI. Extending the architecture with memoization and a simple cache would further enhance responsiveness and user experience.