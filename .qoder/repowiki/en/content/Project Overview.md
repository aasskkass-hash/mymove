# Project Overview

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [index.html](file://index.html)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)
- [src/components/Hero.jsx](file://src/components/Hero.jsx)
- [src/components/MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [src/components/MovieCard.jsx](file://src/components/MovieCard.jsx)
- [src/pages/Home.jsx](file://src/pages/Home.jsx)
- [src/pages/Movies.jsx](file://src/pages/Movies.jsx)
- [src/pages/Series.jsx](file://src/pages/Series.jsx)
- [src/pages/Categories.jsx](file://src/pages/Categories.jsx)
- [src/pages/Search.jsx](file://src/pages/Search.jsx)
- [src/pages/Watch.jsx](file://src/pages/Watch.jsx)
- [src/services/api.js](file://src/services/api.js)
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
MovieStream is an Arabic-language streaming platform focused on delivering a seamless experience for discovering, browsing, and watching Arabic and international movies and series. Built with modern web technologies, the platform emphasizes content discovery through categorized browsing, robust search capabilities, and a streamlined watch experience powered by external APIs.

Key objectives:
- Provide a localized Arabic interface optimized for regional content.
- Enable intuitive navigation via categories, search, and featured highlights.
- Deliver a responsive watch experience with integrated playback and download links.
- Support scalable content retrieval with pagination and flexible API handling.

Target audience:
- Arabic-speaking viewers seeking movies and series across genres and regions.
- Users who prefer curated categories and quick search access to content.

## Project Structure
The project follows a React-based frontend architecture with Vite for development and build tooling. The structure is organized by feature and responsibility:
- Entry point initializes routing and app shell.
- Pages represent top-level views (Home, Movies, Series, Categories, Search, Watch).
- Components encapsulate reusable UI elements (Navbar, Hero, MovieGrid, MovieCard).
- Services abstract API interactions and data normalization.

```mermaid
graph TB
Root["index.html<br/>App Shell"] --> Main["src/main.jsx<br/>Bootstraps React + Router"]
Main --> App["src/App.jsx<br/>Routing + Navbar"]
App --> Home["src/pages/Home.jsx<br/>Hero + MovieGrid sections"]
App --> Movies["src/pages/Movies.jsx<br/>Category tabs + grid"]
App --> Series["src/pages/Series.jsx<br/>Category tabs + grid"]
App --> Categories["src/pages/Categories.jsx<br/>Category cards"]
App --> Search["src/pages/Search.jsx<br/>Search form + results"]
App --> Watch["src/pages/Watch.jsx<br/>Video player + downloads"]
App --> Navbar["src/components/Navbar.jsx<br/>Nav + Search"]
Home --> Hero["src/components/Hero.jsx<br/>Featured spotlight"]
Home --> MovieGrid["src/components/MovieGrid.jsx<br/>Content grid"]
Movies --> MovieGrid
Series --> MovieGrid
MovieGrid --> MovieCard["src/components/MovieCard.jsx<br/>Item card"]
App --> API["src/services/api.js<br/>Axios client + endpoints"]
```

**Diagram sources**
- [index.html:1-17](file://index.html#L1-L17)
- [src/main.jsx:1-13](file://src/main.jsx#L1-L13)
- [src/App.jsx:1-42](file://src/App.jsx#L1-L42)
- [src/pages/Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [src/pages/Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/components/Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [src/components/Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [src/components/MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [src/components/MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)
- [index.html:1-17](file://index.html#L1-L17)
- [src/main.jsx:1-13](file://src/main.jsx#L1-L13)
- [src/App.jsx:1-42](file://src/App.jsx#L1-L42)

## Core Components
- Application shell and routing: Centralized routes and layout with a shared Navbar.
- Content presentation:
  - Hero: Prominent featured content with metadata and call-to-action buttons.
  - MovieGrid: Responsive grid rendering with skeleton loaders and “no results” states.
  - MovieCard: Individual item with overlay play button, rating, and metadata.
- Pages:
  - Home: Aggregates featured content and curated sections.
  - Movies/Series: Category-driven browsing with pagination and filtering.
  - Categories: Browseable category cards for movies and series.
  - Search: Query-based results with pagination and flexible response handling.
  - Watch: Video playback via iframe and download links extraction.
- Services: Unified Axios client with endpoint abstraction and robust JSON extraction from varied API responses.

**Section sources**
- [src/components/Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [src/components/MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [src/components/MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [src/pages/Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [src/pages/Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

## Architecture Overview
The application uses a client-side routing model with React Router and a centralized service layer for API communication. The Navbar integrates search submission and navigation. Pages orchestrate data fetching and render lists or single-item views. The Watch page handles dynamic content resolution and playback.

```mermaid
graph TB
subgraph "UI Layer"
Navbar["Navbar.jsx"]
Home["Home.jsx"]
Movies["Movies.jsx"]
Series["Series.jsx"]
Categories["Categories.jsx"]
Search["Search.jsx"]
Watch["Watch.jsx"]
Hero["Hero.jsx"]
MovieGrid["MovieGrid.jsx"]
MovieCard["MovieCard.jsx"]
end
subgraph "Services"
API["api.js<br/>Axios client + endpoints"]
end
Navbar --> Search
Home --> Hero
Home --> MovieGrid
Movies --> MovieGrid
Series --> MovieGrid
MovieGrid --> MovieCard
Search --> MovieGrid
MovieCard --> Watch
Hero --> Watch
Watch --> API
Movies --> API
Series --> API
Search --> API
```

**Diagram sources**
- [src/components/Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [src/pages/Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [src/pages/Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/components/Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [src/components/MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [src/components/MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

## Detailed Component Analysis

### Routing and Navigation
- HashRouter is used at the root to enable static hosting scenarios.
- App defines routes for Home, Movies, Series, Categories, Search, and Watch, including a fallback for not-found pages.
- Navbar provides desktop and mobile navigation, a persistent search bar, and route-aware links.

```mermaid
sequenceDiagram
participant U as "User"
participant N as "Navbar.jsx"
participant R as "React Router"
participant P as "Target Page"
U->>N : "Click navigation link"
N->>R : "navigate(to)"
R-->>P : "Render matched route"
U->>N : "Submit search form"
N->>R : "navigate(/search?q=...)"
R-->>P : "Render Search page"
```

**Diagram sources**
- [src/main.jsx:1-13](file://src/main.jsx#L1-L13)
- [src/App.jsx:1-42](file://src/App.jsx#L1-L42)
- [src/components/Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

**Section sources**
- [src/main.jsx:1-13](file://src/main.jsx#L1-L13)
- [src/App.jsx:1-42](file://src/App.jsx#L1-L42)
- [src/components/Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

### Content Browsing and Categories
- Movies and Series pages implement category tabs and pagination.
- Data normalization accommodates varying API response shapes.
- Filtering ensures movies exclude episode entries and applies genre-specific rules.

```mermaid
flowchart TD
Start(["Open Movies/Series"]) --> Load["Fetch category content (page 1)"]
Load --> Normalize["Normalize API response<br/>Array/object/string"]
Normalize --> Filter["Filter items<br/>Exclude episodes / apply rules"]
Filter --> Render["Render MovieGrid"]
Render --> HasMore{"Has more items?"}
HasMore --> |Yes| Prompt["Show 'Load more'"]
Prompt --> Paginate["Increment page + fetch next"]
Paginate --> Normalize
HasMore --> |No| End(["Idle"])
```

**Diagram sources**
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [src/components/MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

**Section sources**
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [src/pages/Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)

### Search Workflow
- Search page reads query from URL params, triggers paginated queries, and merges results.
- Handles multiple response formats and displays “no results” messaging.

```mermaid
sequenceDiagram
participant U as "User"
participant S as "Search.jsx"
participant A as "api.js"
participant G as "MovieGrid.jsx"
U->>S : "Enter query + submit"
S->>S : "setSearchParams(q)"
S->>A : "searchContent(query, page)"
A-->>S : "results (array/object)"
S->>S : "merge results by page"
S->>G : "render with results"
U->>S : "click 'Load more'"
S->>A : "searchContent(query, page++)"
```

**Diagram sources**
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/services/api.js:92-113](file://src/services/api.js#L92-L113)
- [src/components/MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

**Section sources**
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/services/api.js:92-113](file://src/services/api.js#L92-L113)

### Video Streaming and Downloads
- Watch page resolves content details, extracts JSON from mixed responses, filters servers to a preferred provider, and renders an iframe-based player.
- Download links are extracted and presented as clickable buttons.

```mermaid
sequenceDiagram
participant U as "User"
participant MC as "MovieCard.jsx"
participant W as "Watch.jsx"
participant A as "api.js"
U->>MC : "Click item"
MC-->>W : "Navigate to /watch/ : link"
W->>A : "getContentDetails(decodedLink)"
A-->>W : "raw response (HTML + JSON)"
W->>W : "extractJsonFromResponse()"
W->>W : "normalizeArray(servers/downloads)"
W->>W : "filter servers (e.g., 'fora')"
W-->>U : "iframe player + download buttons"
```

**Diagram sources**
- [src/components/MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/services/api.js:161-181](file://src/services/api.js#L161-L181)

**Section sources**
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/services/api.js:161-181](file://src/services/api.js#L161-L181)

### Data Flow Patterns
- Centralized API client with endpoint helpers and robust JSON extraction.
- Pages orchestrate loading states, pagination, and result merging.
- Components remain presentational and receive normalized props.

```mermaid
graph LR
P_Home["Home.jsx"] --> S_API["api.js"]
P_Movies["Movies.jsx"] --> S_API
P_Series["Series.jsx"] --> S_API
P_Search["Search.jsx"] --> S_API
P_Watch["Watch.jsx"] --> S_API
S_API --> ExtAPI["External API"]
```

**Diagram sources**
- [src/pages/Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

## Dependency Analysis
- Runtime dependencies include React, React DOM, React Router, Axios, React Player, and Lucide icons.
- Build-time dependencies include Vite and @vitejs/plugin-react.
- The app runs on Vite’s dev server and can be previewed locally.

```mermaid
graph TB
Pkg["package.json"] --> React["react@^18.2.0"]
Pkg --> Router["react-router-dom@^6.20.0"]
Pkg --> Axios["axios@^1.6.0"]
Pkg --> Player["react-player@^2.13.0"]
Pkg --> Icons["lucide-react@^0.294.0"]
Pkg --> Vite["vite@^5.0.0"]
Pkg --> VitePlugin["@vitejs/plugin-react"]
```

**Diagram sources**
- [package.json:1-26](file://package.json#L1-L26)

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

## Performance Considerations
- Lazy image loading and placeholder fallbacks reduce render thrash.
- Skeleton loaders during initial fetch improve perceived performance.
- Pagination prevents large datasets from overwhelming the UI.
- JSON extraction mitigates network noise from mixed response formats.
- Consider adding caching strategies for repeated category loads and search queries.

## Troubleshooting Guide
Common issues and resolutions:
- CORS errors when calling external API:
  - The service supports a configurable proxy flag and a real API endpoint. Switch the proxy setting or ensure the backend proxy is running.
- Unexpected API responses:
  - The service includes robust JSON extraction to handle HTML fragments and partial responses. Verify logs for extracted shapes.
- Empty results:
  - Some pages filter out episodes or apply category rules; confirm category selection and pagination.
- Video playback issues:
  - The Watch page relies on an iframe-based player. Confirm the selected server link and sandbox permissions.

**Section sources**
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)
- [src/pages/Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

## Conclusion
MovieStream delivers a focused, Arabic-first streaming experience with clear navigation, robust search, and a reliable watch flow. Its modular component architecture and centralized service layer support maintainability and scalability. With thoughtful pagination, filtering, and error handling, the platform provides a solid foundation for expanding content offerings and enhancing user engagement.

## Appendices

### Technology Stack
- Frontend framework: React 18.2.0
- Routing: react-router-dom 6.x
- HTTP client: axios 1.x
- UI icons: lucide-react
- Media playback: react-player
- Build tool: Vite 5.0.0
- Dev plugin: @vitejs/plugin-react

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)

### Browser Compatibility and Deployment
- The app targets modern browsers with ES modules support.
- Development server binds to 0.0.0.0 and exposes ports configurable in Vite config.
- Preview server runs on a separate port for production-like testing.

**Section sources**
- [vite.config.js:1-17](file://vite.config.js#L1-L17)
- [index.html:1-17](file://index.html#L1-L17)