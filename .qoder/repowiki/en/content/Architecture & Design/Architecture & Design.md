# Architecture & Design

<cite>
**Referenced Files in This Document**
- [main.jsx](file://src/main.jsx)
- [App.jsx](file://src/App.jsx)
- [Navbar.jsx](file://src/components/Navbar.jsx)
- [Hero.jsx](file://src/components/Hero.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [api.js](file://src/services/api.js)
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [index.html](file://index.html)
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
This document describes the architecture and design of MovieStream, a React-based streaming discovery application. The system follows a component-driven structure with clear separation of concerns among pages, components, and services. It integrates with an external API via an Axios-based service layer, manages routing with React Router using hash-based navigation, and implements data-fetching patterns with asynchronous state updates. The document explains routing strategy, API integration, state management, and scalability considerations.

## Project Structure
The project is organized into distinct layers:
- Entry point initializes the React app and wraps it in a hash-based router.
- Pages represent top-level routes and orchestrate data fetching and rendering.
- Components encapsulate reusable UI elements and presentational logic.
- Services abstract API communication and data normalization.
- Routing is configured declaratively in the main App component.

```mermaid
graph TB
Entry["main.jsx<br/>Bootstrap app and HashRouter"] --> App["App.jsx<br/>Routing and layout"]
App --> Navbar["components/Navbar.jsx<br/>Navigation and search"]
App --> Pages["Pages (Home, Movies, Series,<br/>Categories, Search, Watch)"]
Pages --> Components["Components (Hero, MovieGrid, MovieCard)"]
Pages --> Services["services/api.js<br/>Axios client and endpoints"]
Services --> ExternalAPI["External API<br/>dfkz.xo.je/egydead"]
```

**Diagram sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [package.json:1-26](file://package.json#L1-L26)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)
- [index.html:1-17](file://index.html#L1-L17)

## Core Components
- App: Declares routes and renders the global layout with Navbar and main content area.
- Navbar: Provides navigation links, a responsive search form, and mobile menu/search toggles.
- Hero: Renders a prominent hero section with media metadata and action buttons.
- MovieGrid: Displays a grid of items with skeleton loaders during loading and empty states.
- MovieCard: Individual item card with metadata, overlay play button, and navigation to watch page.
- Pages:
  - Home: Fetches featured content and multiple categories in parallel, sets a featured movie, and renders grids.
  - Movies: Manages category tabs, pagination, and robust data normalization for heterogeneous API responses.
  - Categories: Lists movie and series categories with persistent selection in local storage.
  - Search: Handles query parameters, paginates results, and normalizes diverse API result shapes.
  - Watch: Parses and normalizes content details, filters servers/downloads, and renders playback UI.
- Services:
  - api.js: Centralized Axios client, CORS handling, JSON extraction utilities, and typed endpoints for movies, series, search, and details.

**Section sources**
- [App.jsx:11-42](file://src/App.jsx#L11-L42)
- [Navbar.jsx:6-122](file://src/components/Navbar.jsx#L6-L122)
- [Hero.jsx:6-97](file://src/components/Hero.jsx#L6-L97)
- [MovieGrid.jsx:4-58](file://src/components/MovieGrid.jsx#L4-L58)
- [MovieCard.jsx:5-74](file://src/components/MovieCard.jsx#L5-L74)
- [Home.jsx:7-82](file://src/pages/Home.jsx#L7-L82)
- [Movies.jsx:18-177](file://src/pages/Movies.jsx#L18-L177)
- [Categories.jsx:26-79](file://src/pages/Categories.jsx#L26-L79)
- [Search.jsx:8-138](file://src/pages/Search.jsx#L8-L138)
- [Watch.jsx:37-196](file://src/pages/Watch.jsx#L37-L196)
- [api.js:12-207](file://src/services/api.js#L12-L207)

## Architecture Overview
The system employs a layered architecture:
- Presentation Layer: Pages and Components render UI and manage local state.
- Service Layer: api.js encapsulates HTTP requests, error handling, and response normalization.
- Routing Layer: React Router (HashRouter) manages navigation and route parameters.
- External Integration: Axios client communicates with an external API, optionally via a CORS proxy.

```mermaid
graph TB
subgraph "Presentation"
P_Home["Home.jsx"]
P_Movies["Movies.jsx"]
P_Categories["Categories.jsx"]
P_Search["Search.jsx"]
P_Watch["Watch.jsx"]
C_Hero["Hero.jsx"]
C_Grid["MovieGrid.jsx"]
C_Card["MovieCard.jsx"]
Nav["Navbar.jsx"]
end
subgraph "Services"
S_API["services/api.js"]
end
subgraph "Routing"
R_App["App.jsx"]
R_Main["main.jsx"]
end
subgraph "External"
E_API["External API<br/>dfkz.xo.je/egydead"]
end
R_Main --> R_App
R_App --> Nav
R_App --> P_Home
R_App --> P_Movies
R_App --> P_Categories
R_App --> P_Search
R_App --> P_Watch
P_Home --> C_Hero
P_Home --> C_Grid
C_Grid --> C_Card
P_Movies --> C_Grid
P_Categories --> P_Movies
P_Search --> C_Grid
P_Watch --> S_API
P_Home --> S_API
P_Movies --> S_API
P_Search --> S_API
S_API --> E_API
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
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:1-207](file://src/services/api.js#L1-L207)

## Detailed Component Analysis

### Routing Strategy
- Hash-based routing is enabled via HashRouter at the application root, ensuring compatibility with static hosting environments.
- Routes include home, movies, series, categories, search, and dynamic watch page with a parameterized link.
- A catch-all route renders a simple not-found component.

```mermaid
sequenceDiagram
participant U as "User"
participant N as "Navbar.jsx"
participant R as "App.jsx Routes"
participant P as "Target Page"
participant S as "services/api.js"
U->>N : "Click navigation or submit search"
N->>R : "Navigate to route"
R->>P : "Render page component"
P->>S : "Call service function (optional)"
S-->>P : "Return normalized data"
P-->>U : "Render UI with data"
```

**Diagram sources**
- [main.jsx:7-13](file://src/main.jsx#L7-L13)
- [App.jsx:16-25](file://src/App.jsx#L16-L25)
- [Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [api.js:93-113](file://src/services/api.js#L93-L113)

**Section sources**
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

### API Integration Layer
- Axios client is configured with timeouts and headers; credentials are disabled.
- Endpoints support search, movies, series, and content details.
- JSON extraction utilities handle inconsistent API responses (strings containing JSON, arrays, objects).
- Optional CORS proxy is configurable; otherwise direct calls to the external API are attempted.

```mermaid
flowchart TD
Start(["Call API Function"]) --> BuildURL["Build Endpoint URL<br/>Proxy or Real API"]
BuildURL --> Request["HTTP GET via Axios"]
Request --> Response{"Response Type?"}
Response --> |Array/Object| Normalize["Return as-is"]
Response --> |String| Extract["Extract JSON substring<br/>and parse"]
Extract --> Normalize
Normalize --> Done(["Return Data"])
```

**Diagram sources**
- [api.js:12-60](file://src/services/api.js#L12-L60)
- [api.js:93-113](file://src/services/api.js#L93-L113)
- [api.js:116-136](file://src/services/api.js#L116-L136)
- [api.js:139-159](file://src/services/api.js#L139-L159)
- [api.js:162-181](file://src/services/api.js#L162-L181)

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)

### State Management Patterns
- Pages use React hooks (useState, useEffect) to manage local state and lifecycle effects.
- Parallel data fetching is used on the home page to optimize load times.
- Pagination state is maintained per page to append results incrementally.
- Local storage is used to persist selected category identifiers for subsequent navigation.

```mermaid
sequenceDiagram
participant P as "Page Component"
participant H as "useEffect Hook"
participant S as "services/api.js"
participant UI as "UI"
P->>H : "Initialize effect"
H->>S : "Call service function"
S-->>H : "Return normalized data"
H->>P : "Set state (loading=false, data)"
P->>UI : "Render with props"
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Movies.jsx:25-125](file://src/pages/Movies.jsx#L25-L125)
- [Search.jsx:18-56](file://src/pages/Search.jsx#L18-L56)
- [Categories.jsx:37-48](file://src/pages/Categories.jsx#L37-L48)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)

### Data Flow Patterns
- Pages trigger service calls, receive normalized data, and pass it down to components.
- Components render skeletons while loading and handle empty states gracefully.
- Watch page parses and normalizes content details, filters servers/downloads, and renders playback UI.

```mermaid
sequenceDiagram
participant Page as "Movies.jsx"
participant API as "services/api.js : getMovies"
participant Comp as "MovieGrid.jsx"
participant Card as "MovieCard.jsx"
Page->>API : "fetchMovies(type, page)"
API-->>Page : "Normalized array"
Page->>Comp : "Render with movies prop"
Comp->>Card : "Map items to cards"
Card-->>User : "Interactive cards with navigation"
```

**Diagram sources**
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [api.js:116-136](file://src/services/api.js#L116-L136)
- [MovieGrid.jsx:44-50](file://src/components/MovieGrid.jsx#L44-L50)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)

**Section sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)

### Component Relationships
- Pages own state and orchestrate data fetching; components are presentational and props-driven.
- Navbar is a shared header component used across pages.
- Hero, MovieGrid, and MovieCard compose the content presentation layer.

```mermaid
classDiagram
class Navbar
class Hero
class MovieGrid
class MovieCard
class Home
class Movies
class Categories
class Search
class Watch
Home --> Hero : "renders"
Home --> MovieGrid : "renders"
MovieGrid --> MovieCard : "maps items"
Movies --> MovieGrid : "renders"
Search --> MovieGrid : "renders"
Watch --> MovieCard : "navigates to"
Navbar <.. Home : "used by"
Navbar <.. Movies : "used by"
Navbar <.. Categories : "used by"
Navbar <.. Search : "used by"
Navbar <.. Watch : "used by"
```

**Diagram sources**
- [Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

## Dependency Analysis
- Runtime dependencies include React, React DOM, React Router, Axios, Lucide icons, and React Player.
- Vite is used for development and build tooling with a local server and preview server.
- The app runs in a right-to-left, Arabic locale environment.

```mermaid
graph TB
D_Pkg["package.json<br/>Dependencies"] --> D_React["react"]
D_Pkg --> D_DOM["react-dom"]
D_Pkg --> D_Router["react-router-dom"]
D_Pkg --> D_Axios["axios"]
D_Pkg --> D_Lucide["lucide-react"]
D_Pkg --> D_Player["react-player"]
Dev["vite.config.js<br/>Dev/Preview Servers"] --> HTML["index.html<br/>Root container"]
```

**Diagram sources**
- [package.json:11-24](file://package.json#L11-L24)
- [vite.config.js:4-17](file://vite.config.js#L4-L17)
- [index.html:12-16](file://index.html#L12-L16)

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)
- [index.html:1-17](file://index.html#L1-L17)

## Performance Considerations
- Parallel fetching on the home page reduces total load time by fetching multiple content streams concurrently.
- Skeleton loaders improve perceived performance during data loading.
- Pagination prevents large payloads and enables incremental loading.
- Lazy image loading and error fallbacks reduce rendering overhead and improve resilience.
- Consider adding caching strategies (e.g., in-memory or browser cache) for repeated queries and reducing redundant network calls.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
- CORS errors: Toggle the proxy flag in the API service to route requests through a backend proxy.
- Inconsistent API responses: The service includes robust JSON extraction utilities to handle strings containing JSON and arrays/objects.
- Route navigation: Ensure hash-based routing is used for static hosting; verify route parameters (e.g., watch link) are properly encoded.
- Search and pagination: Confirm query parameters are present and that pagination logic appends results correctly.

**Section sources**
- [api.js:3-11](file://src/services/api.js#L3-L11)
- [api.js:21-60](file://src/services/api.js#L21-L60)
- [main.jsx:3](file://src/main.jsx#L3)
- [Watch.jsx:42-64](file://src/pages/Watch.jsx#L42-L64)

## Conclusion
MovieStream’s architecture cleanly separates routing, presentation, and service layers. Pages coordinate data fetching and state, components focus on presentation, and the service layer abstracts API integration and normalization. Hash-based routing ensures portability, while robust data normalization and pagination enhance reliability and performance. The design supports scalability through modular components and centralized service logic.

[No sources needed since this section summarizes without analyzing specific files]

## Appendices
- Scalability considerations:
  - Introduce a central state manager (e.g., React Context or a lightweight store) for cross-page state sharing.
  - Add caching and deduplication for frequent queries to reduce network usage.
  - Split large pages into smaller chunks and implement code splitting for lazy loading.
  - Centralize error boundaries and logging for improved observability.

[No sources needed since this section provides general guidance]