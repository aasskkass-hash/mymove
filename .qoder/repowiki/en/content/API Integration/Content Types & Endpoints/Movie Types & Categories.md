# Movie Types & Categories

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [App.jsx](file://src/App.jsx)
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
This document explains MovieStream’s movie type definitions and categorization system. It focuses on the MOVIE_TYPES enumeration and how different content categories are represented, mapped to backend API parameters, and integrated across the application. It also covers Arabic-to-English mapping, parameter validation, filtering mechanisms, and content discovery workflows.

## Project Structure
The categorization system spans several frontend components and a shared service module:
- Centralized type definitions and API functions live in the services layer.
- Category selection and navigation are handled in dedicated pages.
- UI components render content grids and cards.

```mermaid
graph TB
subgraph "Services"
API["api.js<br/>MOVIE_TYPES, getMovies(), getSeries()"]
end
subgraph "Pages"
Home["Home.jsx<br/>Featured content"]
Movies["Movies.jsx<br/>Movie tabs + pagination"]
Series["Series.jsx<br/>Series tabs + pagination"]
Categories["Categories.jsx<br/>Category grid"]
end
subgraph "Components"
MovieGrid["MovieGrid.jsx<br/>Grid renderer"]
MovieCard["MovieCard.jsx<br/>Item card"]
end
App["App.jsx<br/>Routing"]
App --> Home
App --> Movies
App --> Series
App --> Categories
Home --> API
Movies --> API
Series --> API
Categories --> API
Movies --> MovieGrid
Series --> MovieGrid
MovieGrid --> MovieCard
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Movies.jsx:18-28](file://src/pages/Movies.jsx#L18-L28)
- [Series.jsx:18-28](file://src/pages/Series.jsx#L18-L28)
- [Categories.jsx:26-76](file://src/pages/Categories.jsx#L26-L76)
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-31](file://src/components/MovieCard.jsx#L5-L31)
- [api.js:56-84](file://src/services/api.js#L56-L84)

**Section sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [api.js:56-84](file://src/services/api.js#L56-L84)

## Core Components
- MOVIE_TYPES: Defines the frontend-friendly keys and backend parameter values for movie categories.
- SERIES_TYPES: Defines the frontend-friendly keys and backend parameter values for series categories.
- getMovies(type, page): Fetches movies from the backend using the provided type parameter.
- getSeries(type, page): Fetches series from the backend using the provided type parameter.
- Category pages: Use these types to populate category grids and tabs, and to drive content discovery.

Key responsibilities:
- MOVIE_TYPES and SERIES_TYPES centralize the mapping between human-readable categories and backend parameters.
- Pages orchestrate category selection, pagination, and rendering.
- Components handle presentation and basic data normalization.

**Section sources**
- [api.js:56-84](file://src/services/api.js#L56-L84)
- [api.js:107-149](file://src/services/api.js#L107-L149)
- [Categories.jsx:6-24](file://src/pages/Categories.jsx#L6-L24)
- [Movies.jsx:6-16](file://src/pages/Movies.jsx#L6-L16)
- [Series.jsx:6-16](file://src/pages/Series.jsx#L6-L16)

## Architecture Overview
The categorization system follows a unidirectional data flow:
- Users select a category in the UI (Categories, Movies, or Series).
- The selected category ID (from MOVIE_TYPES or SERIES_TYPES) is passed to getMovies/getSeries.
- The service layer constructs the backend URL with the type parameter and page.
- Responses are normalized and rendered in MovieGrid and MovieCard components.

```mermaid
sequenceDiagram
participant User as "User"
participant Page as "Movies.jsx"
participant API as "api.js : getMovies()"
participant Backend as "External API"
User->>Page : Click category tab
Page->>Page : setState(activeCategory)
Page->>API : getMovies(categoryId, page)
API->>Backend : GET /movie.php?type={categoryId}&page={page}
Backend-->>API : JSON payload
API-->>Page : Normalized results
Page->>Page : Render MovieGrid
Page->>Page : Render MovieCard items
```

**Diagram sources**
- [Movies.jsx:18-28](file://src/pages/Movies.jsx#L18-L28)
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [api.js:107-127](file://src/services/api.js#L107-L127)
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-31](file://src/components/MovieCard.jsx#L5-L31)

## Detailed Component Analysis

### MOVIE_TYPES Enumeration and Arabic-to-English Mapping
The MOVIE_TYPES object defines frontend-friendly keys and maps them to backend parameter values. The Arabic labels shown in the UI correspond to these backend values.

Supported movie types and backend parameters:
- Foreign films: agnbi
- Cartoons: cartoon
- Asian content: asian
- Turkish films: turkish
- Documentaries: doc
- Dubbed content: dubbed
- Islamic content: islam
- Disney productions: disney
- Indian films: indian
- Anime series: anime_series
- Anime movies: anime_movies
- Arabic productions: arabic

Notes:
- The Arabic labels in the UI (e.g., “أفلام أجنبية”) are localized strings for display and do not affect the backend parameter values.
- The backend expects lowercase parameter values (e.g., agnbi, arabic).

Integration patterns:
- Categories.jsx reads MOVIE_TYPES to build the category grid and sets localStorage keys for navigation.
- Movies.jsx uses MOVIE_TYPES to define tabs and to call getMovies with the selected category.
- Home.jsx uses MOVIE_TYPES for featured content.

Parameter validation requirements:
- The type parameter must match one of the MOVIE_TYPES keys.
- The page parameter defaults to 1 and increments for pagination.

Type-specific filtering mechanisms:
- Movies.jsx applies post-processing filters:
  - Removes items with an episode field (to keep only movies).
  - Applies category-specific filtering for foreign content to exclude Indian content.
- Series.jsx relies on backend filtering for series categories.

Content discovery workflows:
- Categories page: Select a category and navigate to the Movies or Series page.
- Movies page: Choose a category tab to load filtered content.
- Series page: Choose a category tab to load filtered series.
- Home page: Loads featured content across multiple categories.

**Section sources**
- [api.js:56-70](file://src/services/api.js#L56-L70)
- [Categories.jsx:6-15](file://src/pages/Categories.jsx#L6-L15)
- [Movies.jsx:6-16](file://src/pages/Movies.jsx#L6-L16)
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [Series.jsx:6-16](file://src/pages/Series.jsx#L6-L16)
- [Home.jsx:20-24](file://src/pages/Home.jsx#L20-L24)

### API Functions and Backend Integration
- getMovies(type, page): Constructs the URL with the type parameter and page, fetches data, extracts JSON from responses, and returns normalized results.
- getSeries(type, page): Similar to getMovies but for series.
- searchContent(query, page): Searches across movies and series using the provided query.

Usage examples:
- Movies page: fetchMovies(activeCategory, pageNum) calls getMovies(activeCategory, pageNum).
- Home page: getMovies(MOVIE_TYPES.foreign, 1) and getMovies(MOVIE_TYPES.arabic, 1) are used to populate featured sections.
- Categories page: onClick handlers set localStorage keys for selected categories.

Validation and error handling:
- Both getMovies and getSeries wrap requests in try/catch blocks and return empty arrays on failure.
- Response extraction handles arrays, objects, and strings, attempting to parse JSON when needed.

**Section sources**
- [api.js:107-127](file://src/services/api.js#L107-L127)
- [api.js:129-149](file://src/services/api.js#L129-L149)
- [api.js:86-105](file://src/services/api.js#L86-L105)
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [Home.jsx:20-24](file://src/pages/Home.jsx#L20-L24)
- [Categories.jsx:37-48](file://src/pages/Categories.jsx#L37-L48)

### UI Components and Rendering
- MovieGrid renders skeletons during loading, empty states when no results, and a grid of MovieCard items.
- MovieCard displays metadata (title, rating, year, duration) and navigates to the watch page with the selected item and type.

Filtering and normalization:
- MovieCard cleans titles by removing Arabic prefixes/suffixes.
- MovieGrid handles missing images with a placeholder.

**Section sources**
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-31](file://src/components/MovieCard.jsx#L5-L31)
- [MovieCard.jsx:37-39](file://src/components/MovieCard.jsx#L37-L39)

## Dependency Analysis
The categorization system exhibits clear separation of concerns:
- Services (api.js) encapsulate backend integration and type mapping.
- Pages depend on services and pass parameters to API functions.
- Components depend on props from pages and render UI.

```mermaid
graph LR
API["api.js"] --> Movies["Movies.jsx"]
API --> Series["Series.jsx"]
API --> Home["Home.jsx"]
API --> Categories["Categories.jsx"]
Movies --> MovieGrid["MovieGrid.jsx"]
Series --> MovieGrid
MovieGrid --> MovieCard["MovieCard.jsx"]
App["App.jsx"] --> Movies
App --> Series
App --> Home
App --> Categories
```

**Diagram sources**
- [api.js:56-84](file://src/services/api.js#L56-L84)
- [Movies.jsx:18-28](file://src/pages/Movies.jsx#L18-L28)
- [Series.jsx:18-28](file://src/pages/Series.jsx#L18-L28)
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Categories.jsx:26-76](file://src/pages/Categories.jsx#L26-L76)
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-31](file://src/components/MovieCard.jsx#L5-L31)
- [App.jsx:11-28](file://src/App.jsx#L11-L28)

**Section sources**
- [api.js:56-84](file://src/services/api.js#L56-L84)
- [Movies.jsx:18-28](file://src/pages/Movies.jsx#L18-L28)
- [Series.jsx:18-28](file://src/pages/Series.jsx#L18-L28)
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [Categories.jsx:26-76](file://src/pages/Categories.jsx#L26-L76)
- [MovieGrid.jsx:4-55](file://src/components/MovieGrid.jsx#L4-L55)
- [MovieCard.jsx:5-31](file://src/components/MovieCard.jsx#L5-L31)
- [App.jsx:11-28](file://src/App.jsx#L11-L28)

## Performance Considerations
- Pagination: Both Movies and Series pages support incremental loading by increasing the page parameter.
- Parallel loading: Home.jsx fetches multiple content types concurrently to reduce initial load time.
- Response normalization: The API service attempts to extract JSON from mixed responses, reducing downstream parsing overhead.
- UI skeleton loading: MovieGrid provides skeleton placeholders to improve perceived performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Empty results for a category:
  - Verify the category ID matches MOVIE_TYPES keys.
  - Confirm the backend responds with the expected structure; the API service normalizes arrays, objects, and strings.
- Incorrect content (e.g., episodes appearing in movie lists):
  - Movies.jsx filters out items with an episode field and applies category-specific logic for foreign content.
- Navigation problems:
  - Categories.jsx stores selected category IDs in localStorage; ensure the keys are set when navigating from the categories page.
- API errors:
  - getMovies and getSeries return empty arrays on failure; check network connectivity and backend availability.

**Section sources**
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)
- [Categories.jsx:37-48](file://src/pages/Categories.jsx#L37-L48)
- [api.js:107-127](file://src/services/api.js#L107-L127)
- [api.js:129-149](file://src/services/api.js#L129-L149)

## Conclusion
MovieStream’s categorization system cleanly separates frontend-friendly keys from backend parameter values, enabling robust content discovery across movies and series. The MOVIE_TYPES and SERIES_TYPES enumerations, combined with targeted filtering and pagination, deliver a scalable and maintainable architecture. Pages and components integrate seamlessly with the API service to present curated content while handling edge cases gracefully.