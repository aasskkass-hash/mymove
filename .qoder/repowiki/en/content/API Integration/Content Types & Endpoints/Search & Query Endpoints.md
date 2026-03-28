# Search & Query Endpoints

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Search.jsx](file://src/pages/Search.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [Search.css](file://src/pages/Search.css)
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
10. [Appendices](#appendices)

## Introduction
This document explains MovieStream’s search functionality and query endpoint specifications. It covers the searchContent function implementation, query parameter handling, pagination support, result processing, endpoint structure, URL encoding requirements, result format handling, error handling strategies, and integration patterns with the Navbar and Search page components. It also includes practical examples, query optimization techniques, and user experience considerations for search performance and caching.

## Project Structure
The search feature spans several React components and a shared API service:
- API service encapsulates HTTP requests and response normalization
- Search page handles routing, pagination, and rendering
- Navbar integrates global search submission and navigation
- UI components render results and manage loading states

```mermaid
graph TB
subgraph "UI Layer"
Navbar["Navbar.jsx"]
SearchPage["Search.jsx"]
MovieGrid["MovieGrid.jsx"]
MovieCard["MovieCard.jsx"]
end
subgraph "Services"
Api["api.js"]
end
subgraph "Routing"
App["App.jsx"]
end
Navbar --> App
SearchPage --> Api
MovieGrid --> MovieCard
SearchPage --> MovieGrid
App --> SearchPage
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [api.js:87-105](file://src/services/api.js#L87-L105)

**Section sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [package.json:11-17](file://package.json#L11-L17)

## Core Components
- searchContent: Implements the search endpoint, URL encoding, pagination, and result extraction from inconsistent API responses
- Search page: Manages query state, pagination, loading, and rendering results
- Navbar: Provides global search submission and navigates to the search route with URL-encoded query
- MovieGrid and MovieCard: Render search results and handle fallbacks for missing data

Key responsibilities:
- URL construction and encoding for the search endpoint
- Handling multiple response formats from the backend
- Pagination with page number increments
- Graceful error handling and empty-state rendering

**Section sources**
- [api.js:87-105](file://src/services/api.js#L87-L105)
- [Search.jsx:9-23](file://src/pages/Search.jsx#L9-L23)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)

## Architecture Overview
The search flow connects the UI to the API service and renders results through reusable components.

```mermaid
sequenceDiagram
participant User as "User"
participant Navbar as "Navbar.jsx"
participant Router as "React Router"
participant Search as "Search.jsx"
participant API as "api.js"
participant Backend as "External API"
participant Grid as "MovieGrid.jsx"
participant Card as "MovieCard.jsx"
User->>Navbar : Enter search query
Navbar->>Router : Navigate "/search?q=encodedQuery"
Router->>Search : Render Search page
Search->>API : searchContent(query, page)
API->>Backend : GET /?q=encodedQuery&page=page
Backend-->>API : JSON payload (array/object)
API-->>Search : Normalized results
Search->>Grid : Pass results
Grid->>Card : Render cards with fallbacks
Card-->>User : Display results
```

**Diagram sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Search.jsx:18-23](file://src/pages/Search.jsx#L18-L23)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [api.js:87-105](file://src/services/api.js#L87-L105)

## Detailed Component Analysis

### searchContent Function Implementation
- Endpoint: GET https://api.dfkz.xo.je/egydead/?q={query}&page={page}
- URL encoding: query is encoded via encodeURIComponent to ensure special characters are safe
- Pagination: page defaults to 1; subsequent pages increment automatically
- Result extraction: Handles arrays, objects with results key, and objects with movies key
- Error handling: Returns an empty array on failure and logs errors

```mermaid
flowchart TD
Start(["Call searchContent(query, page)"]) --> BuildURL["Build URL with encoded query and page"]
BuildURL --> Request["HTTP GET to external API"]
Request --> Parse["extractJsonFromResponse(data)"]
Parse --> Normalize{"Is array?"}
Normalize --> |Yes| ReturnArray["Return array"]
Normalize --> |No| CheckResults{"Has results/movies key?"}
CheckResults --> |Yes| ReturnKeyed["Return keyed results"]
CheckResults --> |No| ReturnFallback["Return empty array"]
ReturnArray --> End(["Done"])
ReturnKeyed --> End
ReturnFallback --> End
```

**Diagram sources**
- [api.js:87-105](file://src/services/api.js#L87-L105)
- [api.js:15-54](file://src/services/api.js#L15-L54)

**Section sources**
- [api.js:87-105](file://src/services/api.js#L87-L105)
- [api.js:15-54](file://src/services/api.js#L15-L54)

### Search Page Behavior
- Query handling: Reads query from URL search params; triggers fetch on change
- Pagination: Tracks current page; appends results on page > 1; replaces on page 1
- Result processing: Normalizes results from multiple response shapes
- Rendering: Uses MovieGrid; shows “Load more” when more results are available; displays no-results state

```mermaid
sequenceDiagram
participant Search as "Search.jsx"
participant API as "api.js"
participant Grid as "MovieGrid.jsx"
Search->>Search : useEffect(query)
Search->>API : searchContent(query, page)
API-->>Search : results
Search->>Search : Normalize results (array/object)
Search->>Search : setPage(page + 1) on loadMore
Search->>Grid : Render results
```

**Diagram sources**
- [Search.jsx:18-23](file://src/pages/Search.jsx#L18-L23)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [Search.jsx:65-69](file://src/pages/Search.jsx#L65-L69)

**Section sources**
- [Search.jsx:9-23](file://src/pages/Search.jsx#L9-L23)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [Search.jsx:65-69](file://src/pages/Search.jsx#L65-L69)

### Navbar Integration
- Global search form submits query and navigates to the search route
- Query is URL-encoded before navigation
- Resets UI state and closes mobile search panel

```mermaid
sequenceDiagram
participant User as "User"
participant Navbar as "Navbar.jsx"
participant Router as "React Router"
User->>Navbar : Submit search form
Navbar->>Router : navigate("/search?q=encodeURIComponent(query)")
```

**Diagram sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)

**Section sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)

### Result Rendering and Fallbacks
- MovieGrid renders skeletons while loading and shows empty state when no results
- MovieCard extracts normalized fields and applies fallbacks for missing data
- Lazy loading and image error fallbacks improve UX

```mermaid
classDiagram
class MovieGrid {
+movies : Array
+loading : Boolean
+title : String
+render()
}
class MovieCard {
+movie : Object
+type : String
+render()
}
MovieGrid --> MovieCard : "renders"
```

**Diagram sources**
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-71](file://src/components/MovieCard.jsx#L5-L71)

**Section sources**
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-71](file://src/components/MovieCard.jsx#L5-L71)

## Dependency Analysis
- External API: https://api.dfkz.xo.je/egydead/
- Dependencies: axios for HTTP requests, react-router-dom for routing and URL encoding
- Internal dependencies: Search.jsx depends on api.js; Navbar navigates to Search route; MovieGrid and MovieCard depend on normalized props

```mermaid
graph LR
Navbar["Navbar.jsx"] --> App["App.jsx"]
App --> Search["Search.jsx"]
Search --> Api["api.js"]
Search --> MovieGrid["MovieGrid.jsx"]
MovieGrid --> MovieCard["MovieCard.jsx"]
Api --> Axios["axios"]
Search --> Router["react-router-dom"]
Navbar --> Router
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [Search.jsx:1-6](file://src/pages/Search.jsx#L1-L6)
- [Navbar.jsx:1-4](file://src/components/Navbar.jsx#L1-L4)
- [api.js:1](file://src/services/api.js#L1)
- [package.json:11-17](file://package.json#L11-L17)

**Section sources**
- [package.json:11-17](file://package.json#L11-L17)
- [App.jsx:11-28](file://src/App.jsx#L11-L28)

## Performance Considerations
- Network timeouts: axios client configured with a 30-second timeout to prevent hanging requests
- Response parsing: extractJsonFromResponse strips HTML and attempts to extract JSON from mixed responses
- Pagination: Incremental loading reduces initial payload and improves perceived performance
- Rendering: Skeleton loaders and lazy image loading minimize layout shifts and improve UX
- Caching: No client-side caching is implemented; consider adding in-memory or localStorage caching for repeated queries

Practical recommendations:
- Debounce search input to reduce frequent network calls
- Implement result deduplication when appending pages
- Add optimistic UI updates during pagination
- Consider service worker caching for static assets and non-sensitive data

**Section sources**
- [api.js:6-12](file://src/services/api.js#L6-L12)
- [api.js:15-54](file://src/services/api.js#L15-L54)
- [Search.jsx:65-69](file://src/pages/Search.jsx#L65-L69)
- [MovieGrid.jsx:5-24](file://src/components/MovieGrid.jsx#L5-L24)
- [MovieCard.jsx:37-39](file://src/components/MovieCard.jsx#L37-L39)

## Troubleshooting Guide
Common issues and resolutions:
- Empty results: Verify query encoding and endpoint availability; confirm hasMore logic and pagination
- Mixed response formats: searchContent normalizes arrays, objects with results, and objects with movies
- Network failures: API returns empty array; ensure timeout and error logging are functioning
- Image placeholders: MovieCard sets fallback images on error events

Debugging tips:
- Inspect console logs for raw data and normalized results
- Validate URL encoding in Navbar and Search page
- Confirm router path and search param handling

**Section sources**
- [Search.jsx:32-40](file://src/pages/Search.jsx#L32-L40)
- [api.js:97-100](file://src/services/api.js#L97-L100)
- [MovieCard.jsx:37-39](file://src/components/MovieCard.jsx#L37-L39)

## Conclusion
MovieStream’s search functionality provides a robust, user-friendly experience with URL-encoded queries, pagination, and flexible result handling. The integration between Navbar, Search page, and API service ensures consistent behavior across routes. Enhancements such as debouncing, caching, and improved error messaging can further optimize performance and user satisfaction.

## Appendices

### Endpoint Specifications
- Base URL: https://api.dfkz.xo.je/egydead/
- Search endpoint: GET /?q={query}&page={page}
- URL encoding: query must be percent-encoded; page is numeric
- Response formats: array, object with results key, or object with movies key

**Section sources**
- [api.js:87-105](file://src/services/api.js#L87-L105)

### Practical Examples
- Example query: Navigate to /search?q=action&page=2
- Example URL encoding: Special characters in query are encoded automatically by React Router and axios
- Example pagination: On first load, page defaults to 1; subsequent loads increment page number

**Section sources**
- [Search.jsx:18-23](file://src/pages/Search.jsx#L18-L23)
- [Search.jsx:65-69](file://src/pages/Search.jsx#L65-L69)
- [Navbar.jsx:14-15](file://src/components/Navbar.jsx#L14-L15)

### Integration Patterns
- Navbar to Search: Submit query and navigate to /search?q=encodedQuery
- Search to API: Call searchContent with query and page
- Rendering: Pass results to MovieGrid; MovieGrid passes items to MovieCard

**Section sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-71](file://src/components/MovieCard.jsx#L5-L71)

### Result Format Handling
- Arrays: Returned as-is
- Objects with results: Extract results
- Objects with movies: Extract movies
- Fallback: Empty array on error or unexpected shape

**Section sources**
- [api.js:97-100](file://src/services/api.js#L97-L100)
- [Search.jsx:32-40](file://src/pages/Search.jsx#L32-L40)

### User Experience Notes
- Loading states: Skeletons in MovieGrid improve perceived performance
- Empty states: Clear messaging when no results are found
- Accessibility: Proper focus order and placeholder text in forms

**Section sources**
- [Search.css:120-123](file://src/pages/Search.css#L120-L123)
- [Search.css:99-118](file://src/pages/Search.css#L99-L118)
- [Search.jsx:78-88](file://src/pages/Search.jsx#L78-L88)