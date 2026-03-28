# API Integration Layer

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [Hero.jsx](file://src/components/Hero.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [App.jsx](file://src/App.jsx)
- [main.jsx](file://src/main.jsx)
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
This document describes the API integration layer for MovieStream, focusing on centralized API service architecture, CORS proxy implementation, and request/response handling patterns. It explains data extraction utilities, error handling strategies, and retry mechanisms. It also documents API endpoint specifications, request parameter formats, response data structures, and performance optimizations such as request batching, caching strategies, and parallel request handling. Finally, it covers integration with external streaming services and download link management.

## Project Structure
The API integration layer is primarily implemented in a single centralized service module and consumed by page components. The routing and component hierarchy are defined in the application shell.

```mermaid
graph TB
subgraph "Application Shell"
APP["App.jsx"]
MAIN["main.jsx"]
ROUTER["React Router"]
end
subgraph "API Layer"
API["services/api.js"]
end
subgraph "Pages"
HOME["pages/Home.jsx"]
MOVIES["pages/Movies.jsx"]
WATCH["pages/Watch.jsx"]
end
subgraph "Components"
HERO["components/Hero.jsx"]
GRID["components/MovieGrid.jsx"]
end
MAIN --> APP
APP --> ROUTER
ROUTER --> HOME
ROUTER --> MOVIES
ROUTER --> WATCH
HOME --> GRID
HOME --> HERO
HOME --> API
MOVIES --> API
WATCH --> API
```

**Diagram sources**
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)

**Section sources**
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [main.jsx:1-13](file://src/main.jsx#L1-L13)
- [api.js:1-207](file://src/services/api.js#L1-L207)

## Core Components
- Centralized API service: Provides HTTP client configuration, endpoint construction, CORS proxy switching, and robust response extraction utilities.
- Page components: Consume the API service to fetch content for rendering.
- Utility components: Present fetched data and handle navigation.

Key responsibilities:
- Centralized API service: HTTP client creation, endpoint composition, CORS proxy selection, response normalization, and error handling fallbacks.
- Page components: Orchestrate parallel requests, pagination, filtering, and rendering.

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

## Architecture Overview
The API integration layer follows a centralized service pattern:
- A shared Axios instance encapsulates HTTP configuration and defaults.
- Endpoint URLs are constructed dynamically based on parameters.
- A configurable CORS proxy allows bypassing browser CORS restrictions during development.
- Response extraction utilities normalize inconsistent API responses into predictable structures.
- Page components orchestrate parallel requests and render results.

```mermaid
sequenceDiagram
participant UI as "UI Component"
participant API as "Central API Service"
participant Proxy as "CORS Proxy"
participant Real as "External API"
UI->>API : Call function (e.g., getMovies/getSeries/searchContent)
API->>API : Compose endpoint URL
API->>Proxy : GET endpoint via proxy (if enabled)
Proxy-->>API : Forwarded response
API->>Real : GET endpoint directly (if proxy disabled)
Real-->>API : Response payload
API->>API : Extract JSON from response
API-->>UI : Normalized data array/object
```

**Diagram sources**
- [api.js:93-181](file://src/services/api.js#L93-L181)
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)

## Detailed Component Analysis

### Central API Service
The centralized API service defines:
- HTTP client configuration (timeout, headers).
- CORS proxy constants and runtime toggle.
- Endpoint builders for search, movies, series, and content details.
- Robust response extraction utilities to handle inconsistent API responses.
- Parallel data aggregation helpers.

```mermaid
classDiagram
class APIService {
+string CORS_PROXY
+string REAL_API
+boolean USE_PROXY
+Axios api
+extractJsonFromResponse(data) any
+searchContent(query, page) Promise<any[]>
+getMovies(type, page) Promise<any[]>
+getSeries(type, page) Promise<any[]>
+getContentDetails(link) Promise<any>
+getFeaturedContent() Promise<object>
}
```

**Diagram sources**
- [api.js:5-207](file://src/services/api.js#L5-L207)

Key behaviors:
- Endpoint construction: Uses template strings to build paths appended to the base URL.
- Proxy selection: Switches between proxy and real API based on a configuration flag.
- Response extraction: Parses and normalizes mixed content types (strings, arrays, objects).
- Error handling: Returns safe defaults (empty arrays or null) on failures.

**Section sources**
- [api.js:1-207](file://src/services/api.js#L1-L207)

### Home Page Integration
The Home page demonstrates:
- Parallel fetching of multiple content categories.
- Safe handling of returned data arrays.
- Featured content selection and rendering.

```mermaid
sequenceDiagram
participant Home as "Home Page"
participant API as "Central API Service"
Home->>API : getMovies(type, page) x3
API-->>Home : Foreign movies
API-->>Home : Arabic movies
API-->>Home : Series
Home->>Home : Normalize arrays, set state
Home->>Home : Select featured movie
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:184-205](file://src/services/api.js#L184-L205)

**Section sources**
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [api.js:184-205](file://src/services/api.js#L184-L205)

### Movies Page Integration
The Movies page demonstrates:
- Dynamic category selection and pagination.
- Robust response normalization and filtering.
- Additional filtering logic to exclude episodes and refine results.

```mermaid
flowchart TD
Start([Fetch Movies]) --> BuildEndpoint["Build endpoint with category and page"]
BuildEndpoint --> Request["HTTP GET via API service"]
Request --> Response["Raw response"]
Response --> Normalize{"Is response array?"}
Normalize --> |Yes| UseDirectly["Use as-is"]
Normalize --> |No| ParseString["Try parse JSON substring"]
ParseString --> IsArray{"Is array after parse?"}
IsArray --> |Yes| UseParsed["Use parsed array"]
IsArray --> |No| Fallback["Fallback to object handling"]
UseDirectly --> Filter["Filter out episodes"]
UseParsed --> Filter
Fallback --> Filter
Filter --> Finalize["Set state and hasMore"]
Finalize --> End([Render grid])
```

**Diagram sources**
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [api.js:116-136](file://src/services/api.js#L116-L136)

**Section sources**
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [api.js:116-136](file://src/services/api.js#L116-L136)

### Watch Page Integration
The Watch page integrates with the content details endpoint:
- Decodes route params and requests details.
- Applies response extraction to normalize diverse response formats.
- Filters servers and downloads to present streaming and download links.

```mermaid
sequenceDiagram
participant Watch as "Watch Page"
participant API as "Central API Service"
Watch->>API : getContentDetails(link)
API-->>Watch : Raw response (string/object/array)
Watch->>Watch : extractJsonFromResponse()
Watch->>Watch : normalizeArray(servers/downloads)
Watch->>Watch : Filter Forafile servers
Watch-->>Watch : Render iframe and download buttons
```

**Diagram sources**
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [api.js:161-181](file://src/services/api.js#L161-L181)

**Section sources**
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [api.js:161-181](file://src/services/api.js#L161-L181)

### Component-Level Data Flow
- Hero component receives a selected movie and renders metadata.
- MovieGrid component renders a grid of cards and handles loading and empty states.

```mermaid
graph LR
API["API Service"] --> HOME["Home Page"]
HOME --> HERO["Hero Component"]
HOME --> GRID["MovieGrid Component"]
API --> MOVIES["Movies Page"]
MOVIES --> GRID
API --> WATCH["Watch Page"]
WATCH --> IFRAME["Streaming iframe"]
WATCH --> DOWNLOADS["Download buttons"]
```

**Diagram sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

**Section sources**
- [Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [Movies.jsx:1-177](file://src/pages/Movies.jsx#L1-L177)
- [Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)

## Dependency Analysis
External dependencies relevant to API integration:
- Axios: HTTP client for API requests.
- React Router: Navigation and route parameter handling.
- Vite: Development server and build tooling.

```mermaid
graph TB
API["services/api.js"]
AXIOS["axios"]
REACT["react"]
ROUTER["react-router-dom"]
VITE["vite"]
API --> AXIOS
HOME["pages/Home.jsx"] --> API
MOVIES["pages/Movies.jsx"] --> API
WATCH["pages/Watch.jsx"] --> API
APP["App.jsx"] --> ROUTER
MAIN["main.jsx"] --> REACT
MAIN --> ROUTER
MAIN --> VITE
```

**Diagram sources**
- [package.json:11-18](file://package.json#L11-L18)
- [api.js:1-2](file://src/services/api.js#L1-L2)
- [Home.jsx:1-4](file://src/pages/Home.jsx#L1-L4)
- [Movies.jsx:1-2](file://src/pages/Movies.jsx#L1-L2)
- [Watch.jsx:1-3](file://src/pages/Watch.jsx#L1-L3)
- [App.jsx:1-8](file://src/App.jsx#L1-L8)
- [main.jsx:1-5](file://src/main.jsx#L1-L5)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

**Section sources**
- [package.json:11-18](file://package.json#L11-L18)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

## Performance Considerations
- Parallel request handling: The Home page uses Promise.all to fetch multiple content sets concurrently, reducing total load time.
- Response normalization: The API service extracts JSON from mixed responses, avoiding repeated parsing and ensuring consistent downstream consumption.
- Pagination: The Movies page supports pagination with incremental loading, minimizing initial payload sizes.
- Streaming optimization: The Watch page filters servers to a specific provider, reducing unnecessary DOM elements and improving perceived performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- CORS errors: Toggle the proxy flag to route requests through the configured proxy endpoint during development.
- Unexpected response formats: The API service includes robust extraction utilities to handle strings containing JSON fragments and inconsistent object/array shapes.
- Empty results: The API service returns safe defaults (empty arrays/null) on errors, preventing crashes and enabling graceful UI handling.
- Filtering logic: The Movies page applies additional filters to exclude episodes and refine results by category.

**Section sources**
- [api.js:3-10](file://src/services/api.js#L3-L10)
- [api.js:21-60](file://src/services/api.js#L21-L60)
- [Movies.jsx:78-109](file://src/pages/Movies.jsx#L78-L109)
- [Watch.jsx:6-26](file://src/pages/Watch.jsx#L6-L26)

## Conclusion
The API integration layer centralizes HTTP communication, provides flexible CORS handling, and normalizes diverse API responses into consistent structures. Parallel request patterns, robust extraction utilities, and targeted filtering enhance performance and reliability. The layer integrates seamlessly with page components to deliver a responsive user experience across browsing, search, and playback flows.