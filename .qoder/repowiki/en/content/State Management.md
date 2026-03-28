# State Management

<cite>
**Referenced Files in This Document**
- [App.jsx](file://src/App.jsx)
- [main.jsx](file://src/main.jsx)
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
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
This document explains how MovieStream’s React application manages state, fetches data, and coordinates loading and error-handling across pages and shared components. It focuses on:
- React hooks usage patterns (useState, useEffect, useSearchParams, useParams, useNavigate)
- Component state management for search, categories, pagination, and content loading
- Data fetching strategies via centralized service functions
- Loading states, skeleton UI, and error handling
- State persistence and local storage integration
- Performance optimization and memory management

## Project Structure
The application is organized around pages, shared components, and a service layer for API communication. Routing is handled by react-router-dom with a hash-based router.

```mermaid
graph TB
subgraph "Entry"
M["main.jsx<br/>HashRouter + App"]
end
subgraph "Routing"
A["App.jsx<br/>Routes + Page Components"]
end
subgraph "Pages"
H["Home.jsx"]
Mo["Movies.jsx"]
S["Series.jsx"]
Se["Search.jsx"]
C["Categories.jsx"]
W["Watch.jsx"]
end
subgraph "Shared Components"
N["Navbar.jsx"]
He["Hero.jsx"]
MG["MovieGrid.jsx"]
MC["MovieCard.jsx"]
end
subgraph "Services"
API["services/api.js<br/>Axios client + API helpers"]
end
M --> A
A --> H
A --> Mo
A --> S
A --> Se
A --> C
A --> W
A --> N
H --> He
H --> MG
Mo --> MG
S --> MG
Se --> MG
MG --> MC
H --> API
Mo --> API
S --> API
Se --> API
W --> API
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [package.json:1-26](file://package.json#L1-L26)

## Core Components
- Pages coordinate state for their views: Home, Movies, Series, Search, Categories, Watch.
- Shared components manage presentation and small UI states: Navbar, Hero, MovieGrid, MovieCard.
- Services encapsulate API calls and normalization logic.

Key patterns:
- useState for local component state (data arrays, loading flags, pagination, search params).
- useEffect for data fetching and side effects.
- useSearchParams for URL-driven search queries.
- useParams for route-based content details.
- useNavigate for programmatic navigation.

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [api.js:1-207](file://src/services/api.js#L1-L207)

## Architecture Overview
The app follows a unidirectional data flow:
- Pages own state and trigger service calls.
- Services return normalized data and handle response extraction.
- Components render loading skeletons while data is pending.
- Errors are logged and fallback arrays/nulls are returned to prevent crashes.

```mermaid
sequenceDiagram
participant R as "Router<br/>HashRouter"
participant P as "Page Component"
participant S as "Service<br/>api.js"
participant E as "External API"
R->>P : Render route
P->>P : useState + useEffect
P->>S : Call fetch function (e.g., getMovies/getSeries/searchContent)
S->>E : HTTP GET with Axios
E-->>S : Response payload
S->>S : Normalize/extract JSON
S-->>P : Normalized data array/object
P->>P : setState(data), setLoading(false)
P-->>R : Render with data or skeleton
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:115-181](file://src/services/api.js#L115-L181)
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Movies.jsx:25-125](file://src/pages/Movies.jsx#L25-L125)
- [Series.jsx:25-49](file://src/pages/Series.jsx#L25-L49)
- [Search.jsx:18-56](file://src/pages/Search.jsx#L18-L56)

## Detailed Component Analysis

### Home Page State Management
- State: featured movie, foreign/arabic movies, series, loading flag.
- Effect: on mount, fetch multiple content sets concurrently and set slices.
- Rendering: pass loading to MovieGrid to show skeleton placeholders.

```mermaid
flowchart TD
Start(["Mount Home"]) --> SetLoading["Set loading=true"]
SetLoading --> ParallelFetch["Promise.all: getMovies x2 + getSeries"]
ParallelFetch --> Normalize["Normalize arrays"]
Normalize --> SetState["setFeaturedMovie + setMovies + setSeries"]
SetState --> ClearLoading["Set loading=false"]
ClearLoading --> Render["Render Hero + MovieGrid sections"]
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:184-205](file://src/services/api.js#L184-L205)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

### Movies Page State Management
- State: active category, movies array, loading, page, hasMore.
- Effect: on category change, reset page and fetch first page.
- Fetch logic: robust normalization for various response shapes, filter out episodes, special-case “foreign” filtering.
- Pagination: append to existing list on subsequent pages.

```mermaid
flowchart TD
CatChange["Category changed"] --> ResetPage["Set page=1"]
ResetPage --> Fetch["getMovies(category, page)"]
Fetch --> Normalize["Normalize + filter episodes"]
Normalize --> Merge{"pageNum == 1?"}
Merge --> |Yes| Replace["Replace movies"]
Merge --> |No| Append["Append to movies"]
Replace --> UpdateFlags["Set hasMore + loading=false"]
Append --> UpdateFlags
UpdateFlags --> Render["Render MovieGrid + Load More"]
```

**Diagram sources**
- [Movies.jsx:18-125](file://src/pages/Movies.jsx#L18-L125)
- [api.js:115-136](file://src/services/api.js#L115-L136)

**Section sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

### Series Page State Management
- State: active category, series array, loading, page, hasMore.
- Effect: on category change, reset page and fetch first page.
- Fetch logic: expects array; appends on subsequent pages.

```mermaid
flowchart TD
CatChange["Category changed"] --> ResetPage["Set page=1"]
ResetPage --> Fetch["getSeries(category, page)"]
Fetch --> Normalize["Normalize array"]
Normalize --> Merge{"pageNum == 1?"}
Merge --> |Yes| Replace["Replace series"]
Merge --> |No| Append["Append to series"]
Replace --> UpdateFlags["Set hasMore + loading=false"]
Append --> UpdateFlags
UpdateFlags --> Render["Render MovieGrid + Load More"]
```

**Diagram sources**
- [Series.jsx:18-49](file://src/pages/Series.jsx#L18-L49)
- [api.js:138-159](file://src/services/api.js#L138-L159)

**Section sources**
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

### Search Page State Management
- State: search params (via useSearchParams), query, results, loading, page, hasMore, searchQuery.
- Behavior: on query change, reset page and fetch; supports infinite scroll by appending results.
- Rendering: skeleton during loading, “no results” state, and “load more” button.

```mermaid
sequenceDiagram
participant U as "User"
participant N as "Navbar.jsx"
participant S as "Search.jsx"
participant SRV as "api.js.searchContent"
participant G as "MovieGrid.jsx"
U->>N : Enter query
N->>S : navigate(/search?q=query)
S->>S : useSearchParams -> query
S->>S : setPage(1), fetchResults(query, 1)
S->>SRV : searchContent(query, page)
SRV-->>S : results[]
S->>S : setResults/hasMore/loading
S-->>G : movies={results}, loading
U->>S : Click "Load more"
S->>S : setPage(page+1), fetchResults(query, page)
```

**Diagram sources**
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [Search.jsx:8-70](file://src/pages/Search.jsx#L8-L70)
- [api.js:92-113](file://src/services/api.js#L92-L113)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

**Section sources**
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

### Categories Page State Persistence
- Persists selected category IDs to localStorage for later retrieval.
- On navigation to Movies/Series, reads persisted category and navigates accordingly.

```mermaid
flowchart TD
Click["User clicks category card"] --> Persist["localStorage.setItem(selectedMovieCategory | selectedSeriesCategory, id)"]
Persist --> Navigate["Navigate to /movies or /series"]
Navigate --> Read["On Movies/Series mount, read stored category"]
Read --> Apply["Apply as activeCategory"]
```

**Diagram sources**
- [Categories.jsx:26-76](file://src/pages/Categories.jsx#L26-L76)

**Section sources**
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)

### Watch Page State Management
- State: content details, loading.
- Effect: on link param change, decode and fetch details; normalize response to object/array; filter servers/downloads.
- Rendering: skeleton-like fallback while loading; renders story, iframe player, and download links.

```mermaid
sequenceDiagram
participant R as "Router Params"
participant W as "Watch.jsx"
participant SRV as "api.js.getContentDetails"
R->>W : useParams({ link })
W->>W : useEffect(link)
W->>SRV : getContentDetails(decodedLink)
SRV-->>W : raw data
W->>W : extractJsonFromResponse + normalizeArray
W->>W : setData(parsedData), setLoading(false)
W-->>R : Render details + player + downloads
```

**Diagram sources**
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [api.js:161-181](file://src/services/api.js#L161-L181)

**Section sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:1-207](file://src/services/api.js#L1-L207)

### Shared Components and Skeleton States
- Hero: lightweight state to track background image load; renders nothing when no movie.
- MovieGrid: renders skeleton placeholders when loading is true; otherwise renders empty state or grid.
- MovieCard: renders minimal UI with lazy loading and fallback image.

```mermaid
classDiagram
class Hero {
+props movie
+state isLoaded
+useEffect(movie -> setIsLoaded(false))
+renders gradient + title/meta + buttons
}
class MovieGrid {
+props movies, loading, title, type
+renders skeleton when loading
+renders empty or grid
}
class MovieCard {
+props movie, type
+renders image + overlay + rating/year/duration
}
Hero --> MovieCard : "used by Home"
MovieGrid --> MovieCard : "maps over items"
```

**Diagram sources**
- [Hero.jsx:6-94](file://src/components/Hero.jsx#L6-L94)
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-71](file://src/components/MovieCard.jsx#L5-L71)

**Section sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

## Dependency Analysis
- Pages depend on services for data fetching and on shared components for rendering.
- Services depend on axios and export typed constants for categories.
- Router is configured in main.jsx with HashRouter.

```mermaid
graph LR
P_Home["Home.jsx"] --> S_API["services/api.js"]
P_Movies["Movies.jsx"] --> S_API
P_Series["Series.jsx"] --> S_API
P_Search["Search.jsx"] --> S_API
P_Watch["Watch.jsx"] --> S_API
P_Categories["Categories.jsx"] --> P_Movies
P_Categories --> P_Series
P_Navbar["Navbar.jsx"] --> P_Search
P_MovieGrid["MovieGrid.jsx"] --> P_MovieCard["MovieCard.jsx"]
P_Home --> P_Hero["Hero.jsx"]
P_Home --> P_MovieGrid
M_Main["main.jsx"] --> App["App.jsx"]
App --> P_Home
App --> P_Movies
App --> P_Series
App --> P_Search
App --> P_Categories
App --> P_Watch
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

**Section sources**
- [package.json:11-17](file://package.json#L11-L17)
- [api.js:63-90](file://src/services/api.js#L63-L90)

## Performance Considerations
- Concurrency: Home uses concurrent requests to reduce total load time.
- Minimal re-renders: Pages keep state scoped to their needs; MovieGrid conditionally renders skeletons to avoid unnecessary DOM work.
- Lazy loading: MovieCard uses lazy loading on images and provides fallbacks.
- Pagination: Append-only lists prevent re-mounting and preserve virtualized scrolling performance when used.
- Cleanup: Pages do not register global event listeners; memory is reclaimed on unmount.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and remedies:
- CORS errors: toggle proxy usage in the API client and ensure backend proxy is running when required.
- Unexpected response formats: services include robust extraction and normalization; verify logs for raw payloads.
- Empty results: confirm query correctness and pagination logic; ensure hasMore flags are updated after fetch.
- Player/embed issues: Watch filters servers by name/link; verify filtered list is non-empty.

**Section sources**
- [api.js:12-60](file://src/services/api.js#L12-L60)
- [api.js:92-113](file://src/services/api.js#L92-L113)
- [api.js:161-181](file://src/services/api.js#L161-L181)
- [Watch.jsx:74-87](file://src/pages/Watch.jsx#L74-L87)

## Conclusion
MovieStream’s state management is straightforward and component-centric:
- Pages own lifecycle and state, with minimal cross-component sharing.
- Services centralize API concerns and normalize diverse payloads.
- Skeleton UI and loading flags provide responsive UX.
- Local storage persists user-selected categories for continuity.
- Performance relies on concurrency, pagination, and minimal re-renders.

[No sources needed since this section summarizes without analyzing specific files]