# API Integration

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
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
This document describes the external API integration used by the MovieStream frontend. It explains the API service architecture, the CORS proxy configuration, and the data extraction utilities. It also documents supported content types (movies, series, categories), request/response patterns, error handling strategies, endpoint specifications, parameter requirements, and data transformation processes. Finally, it covers integration with external streaming platforms, download link management, content categorization, performance optimization, caching strategies, and fallback mechanisms.

## Project Structure
The API integration resides primarily in a single service module that encapsulates HTTP requests, response normalization, and endpoint routing. Pages consume this service to render content and manage pagination and filtering.

```mermaid
graph TB
subgraph "Frontend"
P_Home["Home.jsx"]
P_Movies["Movies.jsx"]
P_Series["Series.jsx"]
P_Search["Search.jsx"]
P_Watch["Watch.jsx"]
C_MovieGrid["MovieGrid.jsx"]
S_API["api.js"]
end
P_Home --> S_API
P_Movies --> S_API
P_Series --> S_API
P_Search --> S_API
P_Watch --> S_API
P_Home --> C_MovieGrid
P_Movies --> C_MovieGrid
P_Series --> C_MovieGrid
P_Search --> C_MovieGrid
```

**Diagram sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

## Core Components
- API Service (api.js): Provides HTTP client configuration, endpoint construction, CORS proxy toggle, and robust response extraction utilities.
- Page Components: Consume the API service to fetch and display content, manage pagination, and apply content-type-specific transformations.
- Data Presentation: MovieGrid renders lists of movies or series with skeleton loaders and empty-state handling.

Key responsibilities:
- Endpoint routing for search, movies, series, and content details.
- Response normalization to arrays or objects.
- Extraction of JSON from mixed HTML/PHP responses.
- Content-type filtering and categorization.
- Download and streaming link management.

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

## Architecture Overview
The frontend communicates with an external API via Axios. A CORS proxy is configurable to avoid browser CORS restrictions. Responses are normalized and transformed into consistent data structures consumed by page components.

```mermaid
sequenceDiagram
participant UI as "React Page"
participant API as "api.js"
participant Proxy as "CORS Proxy"
participant Real as "External API"
UI->>API : "Call getMovies/getSeries/searchContent/getContentDetails"
API->>API : "Build endpoint and select proxy or real URL"
API->>Proxy : "GET /api/proxy?endpoint=..."
Proxy->>Real : "Forward request"
Real-->>Proxy : "HTML/JSON response"
Proxy-->>API : "Response"
API->>API : "extractJsonFromResponse()"
API-->>UI : "Normalized data (array/object)"
```

**Diagram sources**
- [api.js:5-181](file://src/services/api.js#L5-L181)

## Detailed Component Analysis

### API Service (api.js)
Responsibilities:
- Configure Axios client with timeouts and headers.
- Toggle between a local CORS proxy and the real API.
- Build endpoints for search, movies, series, and content details.
- Extract JSON from responses that may include HTML/PHP warnings.
- Export content-type constants and convenience functions.

Endpoints and parameters:
- GET /?q={query}&page={page} (search)
- GET /movie.php?type={type}&page={page} (movies)
- GET /series.php?type={type}&page={page} (series)
- GET /link.php?link={encodedLink} (content details)

Response normalization:
- Arrays are returned as-is.
- Objects with a results key are unwrapped to results.
- Strings are scanned for JSON blocks and parsed safely.

Error handling:
- Functions return defaults ([] for lists, null for details) on failure.
- Logging is performed to aid debugging.

```mermaid
flowchart TD
Start(["Call API Function"]) --> Build["Build Endpoint"]
Build --> ProxyCheck{"USE_PROXY enabled?"}
ProxyCheck --> |Yes| CallProxy["GET via CORS Proxy"]
ProxyCheck --> |No| CallReal["GET via Real API"]
CallProxy --> Fetch["Axios GET"]
CallReal --> Fetch
Fetch --> Normalize["extractJsonFromResponse()"]
Normalize --> Return["Return normalized data"]
```

**Diagram sources**
- [api.js:5-181](file://src/services/api.js#L5-L181)

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)

### Movies Page (Movies.jsx)
Responsibilities:
- Render movie categories and filter content by type.
- Paginate results and append subsequent pages.
- Apply content-type filtering to exclude episodes from movie lists.
- Normalize diverse API response shapes into arrays.

Behavior highlights:
- Uses MOVIE_TYPES constants for category selection.
- Filters out items with episode identifiers to keep only movies.
- Applies category-specific filters (e.g., excluding certain regional categories).

```mermaid
flowchart TD
Init(["Mount Movies Page"]) --> SelectCat["Select Active Category"]
SelectCat --> Fetch["getMovies(type, page)"]
Fetch --> Normalize["Normalize response to array"]
Normalize --> Filter["Filter out episodes"]
Filter --> CategoryFilter{"Category-specific filter?"}
CategoryFilter --> |Yes| ApplyCat["Apply category rules"]
CategoryFilter --> |No| SkipCat["Skip"]
ApplyCat --> Display["Render grid"]
SkipCat --> Display
```

**Diagram sources**
- [Movies.jsx:30-131](file://src/pages/Movies.jsx#L30-L131)
- [api.js:115-136](file://src/services/api.js#L115-L136)

**Section sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [api.js:62-76](file://src/services/api.js#L62-L76)

### Series Page (Series.jsx)
Responsibilities:
- Render series categories and paginate results.
- Fetch series by type and append pages.

Behavior highlights:
- Uses SERIES_TYPES constants.
- Returns arrays directly from the API.

**Section sources**
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [api.js:78-90](file://src/services/api.js#L78-L90)

### Search Page (Search.jsx)
Responsibilities:
- Handle query parameters and pagination.
- Merge initial and subsequent pages.
- Support multiple response formats (array, results, movies).

Behavior highlights:
- Parses query from URL and triggers fetch.
- Merges results for infinite scroll.
- Handles empty states gracefully.

**Section sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [api.js:92-113](file://src/services/api.js#L92-L113)

### Watch Page (Watch.jsx)
Responsibilities:
- Resolve content details from a deep-link parameter.
- Extract JSON from mixed HTML/PHP responses.
- Normalize servers and downloads into arrays.
- Filter servers to a preferred provider and open in iframe or new tab.
- Render download links with quality/name metadata.

Behavior highlights:
- Decodes the link parameter and calls getContentDetails.
- Normalizes heterogeneous server/download structures.
- Opens the primary server in an iframe and supports opening in a new window.

**Section sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:161-181](file://src/services/api.js#L161-L181)

### Home Page (Home.jsx)
Responsibilities:
- Fetch featured content concurrently (foreign movies, arabic movies, series).
- Slice and render top items.
- Manage loading states.

Behavior highlights:
- Uses MOVIE_TYPES.foreign constant.
- Handles arrays directly from the API.

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [api.js:62-76](file://src/services/api.js#L62-L76)

### MovieGrid Component (MovieGrid.jsx)
Responsibilities:
- Render skeleton loaders during loading.
- Display empty state when no results.
- Render a grid of MovieCard items.

**Section sources**
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

## Dependency Analysis
External dependencies relevant to API integration:
- axios: HTTP client used by the API service.
- react-router-dom: Used by Search.jsx for URL query parameters.
- lucide-react: Icons used in UI (not API-related).

Frontend-to-service relationships:
- Pages depend on api.js for all network operations.
- MovieGrid consumes normalized arrays from pages.

```mermaid
graph LR
Dep_Axios["axios"] --> S_API["api.js"]
Dep_Router["react-router-dom"] --> P_Search["Search.jsx"]
Dep_Icons["lucide-react"] --> P_Search
P_Home["Home.jsx"] --> S_API
P_Movies["Movies.jsx"] --> S_API
P_Series["Series.jsx"] --> S_API
P_Search["Search.jsx"] --> S_API
P_Watch["Watch.jsx"] --> S_API
S_API --> Ext_API["External API"]
```

**Diagram sources**
- [package.json:11-17](file://package.json#L11-L17)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)

**Section sources**
- [package.json:11-17](file://package.json#L11-L17)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)

## Performance Considerations
- Parallel fetching: Home page fetches multiple content types concurrently to reduce total load time.
- Pagination: Movies and Series pages support incremental loading to limit initial payload sizes.
- Response normalization: Ensures minimal reprocessing and consistent rendering.
- Timeout configuration: Axios client configured with a 30-second timeout to prevent hanging requests.
- Local development server: Vite dev server runs on port 5173; the CORS proxy is expected to run on port 5000.

Recommendations:
- Add client-side caching for repeated queries to reduce network usage.
- Implement request deduplication to avoid duplicate fetches for the same endpoint.
- Consider lazy-loading MovieGrid cards to improve perceived performance.
- Introduce retry/backoff for transient failures.

**Section sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Movies.jsx:25-131](file://src/pages/Movies.jsx#L25-L131)
- [Series.jsx:25-55](file://src/pages/Series.jsx#L25-L55)
- [api.js:12-18](file://src/services/api.js#L12-L18)
- [vite.config.js:7-11](file://vite.config.js#L7-L11)

## Troubleshooting Guide
Common issues and resolutions:
- CORS errors: Enable the CORS proxy by setting the toggle flag in the API service and ensure the Flask server is running on port 5000.
- Unexpected HTML/PHP warnings: The response extraction utility automatically cleans HTML and attempts to locate JSON blocks.
- Empty results: Verify query parameters and pagination values; ensure the external API is reachable.
- Mixed response formats: The service normalizes arrays, objects with results, and nested arrays into a consistent shape.
- Download/Server links missing: The Watch page normalizes multiple potential keys for servers/downloads and filters to preferred providers.

Debugging tips:
- Inspect logs printed by API functions and page components to trace request URLs and response shapes.
- Temporarily disable the proxy to test direct connectivity to the external API.

**Section sources**
- [api.js:3-10](file://src/services/api.js#L3-L10)
- [api.js:20-60](file://src/services/api.js#L20-L60)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)

## Conclusion
The MovieStream frontend integrates with an external API through a centralized service module that handles endpoint routing, CORS proxy configuration, and robust response normalization. Pages implement pagination, content-type filtering, and presentation logic tailored to movies, series, and watch details. The design emphasizes resilience against inconsistent API responses and provides clear extension points for caching, retries, and performance enhancements.