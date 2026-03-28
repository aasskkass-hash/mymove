# Content Types & Endpoints

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [App.jsx](file://src/App.jsx)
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
This document provides comprehensive documentation for MovieStream’s content type definitions and API endpoints. It explains the MOVIE_TYPES and SERIES_TYPES enumerations with their Arabic and international mappings, details the endpoint structure for different content categories, and documents pagination support. It also specifies the endpoints for movie.php, series.php, link.php, and search functionality, including query parameter handling, type filtering mechanisms, and content categorization systems. The document addresses endpoint variations, parameter validation, and response format consistency across different content types.

## Project Structure
The frontend application is organized around React components and a centralized API service module. The API service encapsulates all external API interactions, including endpoints for movies, series, search, and content details. Pages consume these APIs and render content through shared components.

```mermaid
graph TB
subgraph "Pages"
Movies["Movies.jsx"]
Series["Series.jsx"]
Search["Search.jsx"]
Categories["Categories.jsx"]
Watch["Watch.jsx"]
end
subgraph "Components"
MovieGrid["MovieGrid.jsx"]
MovieCard["MovieCard.jsx"]
end
subgraph "Services"
API["api.js"]
end
subgraph "Routing"
App["App.jsx"]
end
App --> Movies
App --> Series
App --> Search
App --> Categories
App --> Watch
Movies --> API
Series --> API
Search --> API
Categories --> API
Movies --> MovieGrid
Series --> MovieGrid
Search --> MovieGrid
MovieGrid --> MovieCard
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Categories.jsx:1-40](file://src/pages/Categories.jsx#L1-L40)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [package.json:1-26](file://package.json#L1-L26)

## Core Components
- API Service (api.js): Centralized module for external API interactions, including MOVIE_TYPES and SERIES_TYPES enumerations, endpoint construction, pagination, and response normalization.
- Movies Page (Movies.jsx): Implements movie browsing with category tabs, pagination, and content filtering.
- Series Page (Series.jsx): Implements series browsing with category tabs and pagination.
- Search Page (Search.jsx): Implements search with query parameter handling and pagination.
- Categories Page (Categories.jsx): Provides navigation to movie and series categories.
- MovieGrid Component (MovieGrid.jsx): Renders lists of movies/series with skeleton loading and empty states.
- MovieCard Component (MovieCard.jsx): Renders individual movie/series cards with metadata extraction.

**Section sources**
- [api.js:62-90](file://src/services/api.js#L62-L90)
- [Movies.jsx:18-177](file://src/pages/Movies.jsx#L18-L177)
- [Series.jsx:18-99](file://src/pages/Series.jsx#L18-L99)
- [Search.jsx:8-138](file://src/pages/Search.jsx#L8-L138)
- [Categories.jsx:1-40](file://src/pages/Categories.jsx#L1-L40)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [MovieCard.jsx:5-74](file://src/components/MovieCard.jsx#L5-L74)

## Architecture Overview
The application follows a layered architecture:
- Presentation Layer: Pages and Components
- Service Layer: API module encapsulating network requests and response normalization
- Routing Layer: React Router managing navigation

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Movies.jsx"
participant API as "api.js"
participant Proxy as "CORS Proxy"
participant Real as "Real API"
User->>Page : Select category and page
Page->>API : getMovies(type, page)
API->>Proxy : Build proxy URL (optional)
Proxy-->>API : Forward request
API->>Real : GET /movie.php?type=...&page=...
Real-->>API : JSON response (array or object with results)
API-->>Page : Normalized results
Page-->>User : Render grid with movies
```

**Diagram sources**
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [api.js:116-136](file://src/services/api.js#L116-L136)

**Section sources**
- [api.js:12-18](file://src/services/api.js#L12-L18)
- [api.js:5-10](file://src/services/api.js#L5-L10)

## Detailed Component Analysis

### Content Type Definitions: MOVIE_TYPES and SERIES_TYPES
- MOVIE_TYPES: Defines international identifiers mapped to Arabic content categories for movies.
- SERIES_TYPES: Defines international identifiers mapped to Arabic content categories for series.

Key characteristics:
- International identifiers are used as query parameters for backend endpoints.
- Arabic labels are used for UI presentation.
- Both enumerations are exported for use across pages and components.

```mermaid
classDiagram
class MOVIE_TYPES {
+foreign : "agnbi"
+cartoon : "cartoon"
+asian : "asian"
+turkish : "turkish"
+documentary : "doc"
+dubbed : "dubbed"
+islamic : "islam"
+disney : "disney"
+indian : "indian"
+animeSeries : "anime_series"
+animeMovies : "anime_movies"
+arabic : "arabic"
}
class SERIES_TYPES {
+foreign : "agnbi"
+cartoon : "cartoon"
+asian : "asian"
+turkish : "turkish"
+latin : "latin"
+documentary : "documentary"
+arabic : "arabic"
+african : "african"
+anime : "anime"
+animeDubbed : "anime_dubbed"
}
```

**Diagram sources**
- [api.js:62-90](file://src/services/api.js#L62-L90)

**Section sources**
- [api.js:62-90](file://src/services/api.js#L62-L90)
- [Categories.jsx:6-24](file://src/pages/Categories.jsx#L6-L24)
- [Movies.jsx:6-16](file://src/pages/Movies.jsx#L6-L16)
- [Series.jsx:6-16](file://src/pages/Series.jsx#L6-L16)

### Endpoint Specifications

#### movie.php
- Purpose: Fetch movies by type and page.
- Method: GET
- Base Path: /movie.php
- Query Parameters:
  - type: String (international identifier from MOVIE_TYPES)
  - page: Integer (default 1)
- Pagination: Supported via page parameter.
- Response Format:
  - Array of movie objects.
  - Alternatively, an object containing a results array; the API normalizes to an array.

```mermaid
sequenceDiagram
participant Page as "Movies.jsx"
participant API as "api.js : getMovies"
participant Real as "Real API"
Page->>API : getMovies(type, page)
API->>Real : GET /movie.php?type=...&page=...
Real-->>API : JSON array or { results : [...] }
API-->>Page : Normalized array
```

**Diagram sources**
- [api.js:116-136](file://src/services/api.js#L116-L136)
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)

**Section sources**
- [api.js:116-136](file://src/services/api.js#L116-L136)
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)

#### series.php
- Purpose: Fetch series by type and page.
- Method: GET
- Base Path: /series.php
- Query Parameters:
  - type: String (international identifier from SERIES_TYPES)
  - page: Integer (default 1)
- Pagination: Supported via page parameter.
- Response Format:
  - Array of series objects.
  - Alternatively, an object containing a results array; the API normalizes to an array.

```mermaid
sequenceDiagram
participant Page as "Series.jsx"
participant API as "api.js : getSeries"
participant Real as "Real API"
Page->>API : getSeries(type, page)
API->>Real : GET /series.php?type=...&page=...
Real-->>API : JSON array or { results : [...] }
API-->>Page : Normalized array
```

**Diagram sources**
- [api.js:139-159](file://src/services/api.js#L139-L159)
- [Series.jsx:30-49](file://src/pages/Series.jsx#L30-L49)

**Section sources**
- [api.js:139-159](file://src/services/api.js#L139-L159)
- [Series.jsx:30-49](file://src/pages/Series.jsx#L30-L49)

#### link.php
- Purpose: Retrieve content details for a given link.
- Method: GET
- Base Path: /link.php
- Query Parameters:
  - link: String (URL-encoded content link)
- Response Format:
  - Object containing content details.
  - The API extracts JSON from mixed responses (including HTML warnings).

```mermaid
sequenceDiagram
participant Page as "Watch.jsx"
participant API as "api.js : getContentDetails"
participant Real as "Real API"
Page->>API : getContentDetails(link)
API->>Real : GET /link.php?link=...
Real-->>API : Mixed HTML + JSON
API-->>Page : Parsed JSON object
```

**Diagram sources**
- [api.js:161-181](file://src/services/api.js#L161-L181)

**Section sources**
- [api.js:161-181](file://src/services/api.js#L161-L181)

#### Search
- Purpose: Search movies and series by query and page.
- Method: GET
- Base Path: /
- Query Parameters:
  - q: String (search query)
  - page: Integer (default 1)
- Response Format:
  - Array of results.
  - Alternatively, an object containing results or movies; the API normalizes to an array.

```mermaid
sequenceDiagram
participant Page as "Search.jsx"
participant API as "api.js : searchContent"
participant Real as "Real API"
Page->>API : searchContent(query, page)
API->>Real : GET /?q=...&page=...
Real-->>API : JSON array or { results : [...] | movies : [...] }
API-->>Page : Normalized array
```

**Diagram sources**
- [api.js:93-113](file://src/services/api.js#L93-L113)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)

**Section sources**
- [api.js:93-113](file://src/services/api.js#L93-L113)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)

### Parameter Handling and Validation
- Type Filtering:
  - Movies: The API accepts type parameters from MOVIE_TYPES. The Movies page additionally filters results to exclude episodes by validating the episode field.
  - Series: The API accepts type parameters from SERIES_TYPES.
- Pagination:
  - All endpoints accept a page parameter with a default value of 1.
  - hasMore flags are computed based on response lengths to enable “Load More” functionality.
- Response Normalization:
  - The API normalizes responses that may include HTML warnings or mixed content into pure JSON arrays or objects with results/movies keys.

**Section sources**
- [Movies.jsx:78-107](file://src/pages/Movies.jsx#L78-L107)
- [api.js:93-113](file://src/services/api.js#L93-L113)
- [api.js:116-136](file://src/services/api.js#L116-L136)
- [api.js:139-159](file://src/services/api.js#L139-L159)
- [api.js:161-181](file://src/services/api.js#L161-L181)

### Content Categorization Systems
- Movies:
  - Categories are defined in the Movies page and mapped to MOVIE_TYPES identifiers.
  - UI labels are Arabic for user-friendly navigation.
- Series:
  - Categories are defined in the Series page and mapped to SERIES_TYPES identifiers.
  - UI labels are Arabic for user-friendly navigation.
- Categories Page:
  - Provides navigation links to Movies and Series pages with icons and descriptions.

```mermaid
flowchart TD
Start(["User selects category"]) --> MoviesPage["Movies.jsx"]
Start --> SeriesPage["Series.jsx"]
MoviesPage --> Filter["Filter out episodes<br/>by episode field"]
SeriesPage --> Load["Load series by type and page"]
Filter --> Render["Render MovieGrid"]
Load --> Render
Render --> More{"hasMore?"}
More --> |Yes| LoadMore["Increment page and fetch"]
More --> |No| End(["Done"])
```

**Diagram sources**
- [Movies.jsx:78-125](file://src/pages/Movies.jsx#L78-L125)
- [Series.jsx:30-49](file://src/pages/Series.jsx#L30-L49)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)

**Section sources**
- [Categories.jsx:6-24](file://src/pages/Categories.jsx#L6-L24)
- [Movies.jsx:6-16](file://src/pages/Movies.jsx#L6-L16)
- [Series.jsx:6-16](file://src/pages/Series.jsx#L6-L16)

## Dependency Analysis
- Pages depend on the API service for data fetching.
- Components depend on props passed by pages.
- The API service depends on axios for HTTP requests and handles CORS via a configurable proxy.

```mermaid
graph LR
Movies["Movies.jsx"] --> API["api.js"]
Series["Series.jsx"] --> API
Search["Search.jsx"] --> API
Categories["Categories.jsx"] --> API
API --> Axios["axios"]
API --> CORS["CORS Proxy (optional)"]
API --> Real["Real API"]
MovieGrid["MovieGrid.jsx"] --> MovieCard["MovieCard.jsx"]
```

**Diagram sources**
- [api.js:1-18](file://src/services/api.js#L1-L18)
- [Movies.jsx:1-4](file://src/pages/Movies.jsx#L1-L4)
- [Series.jsx:1-4](file://src/pages/Series.jsx#L1-L4)
- [Search.jsx:1-6](file://src/pages/Search.jsx#L1-L6)
- [Categories.jsx:1-4](file://src/pages/Categories.jsx#L1-L4)
- [MovieGrid.jsx:1-3](file://src/components/MovieGrid.jsx#L1-L3)
- [MovieCard.jsx:1-4](file://src/components/MovieCard.jsx#L1-L4)

**Section sources**
- [api.js:1-18](file://src/services/api.js#L1-L18)
- [package.json:11-17](file://package.json#L11-L17)

## Performance Considerations
- Pagination: Using page-based pagination reduces payload sizes and improves perceived performance.
- Response Normalization: The API extracts JSON from mixed responses to avoid unnecessary parsing overhead.
- Lazy Loading: MovieCard uses lazy loading for images to improve initial render performance.
- Parallel Requests: The featured content fetches multiple categories concurrently to reduce load time.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- CORS Issues:
  - The API supports a configurable proxy flag. If CORS errors occur, enable the proxy and ensure the Flask server is running.
- Unexpected Response Formats:
  - The API normalizes mixed HTML and JSON responses. If parsing fails, verify the endpoint response structure.
- Pagination Not Working:
  - Ensure the page parameter is included in requests and that hasMore flags are computed based on response length.
- Content Filtering:
  - For movies, verify that the episode field is correctly excluded to prevent series episodes from appearing in movie lists.

**Section sources**
- [api.js:5-10](file://src/services/api.js#L5-L10)
- [api.js:21-60](file://src/services/api.js#L21-L60)
- [Movies.jsx:78-107](file://src/pages/Movies.jsx#L78-L107)

## Conclusion
MovieStream’s frontend provides a robust, categorized browsing experience for movies and series with strong pagination support and flexible content filtering. The MOVIE_TYPES and SERIES_TYPES enumerations unify international identifiers with Arabic UI labels, while the API service ensures consistent response handling across endpoints. The modular architecture enables easy maintenance and extension of content types and endpoints.