# Series Types & Categories

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Series.jsx](file://src/pages/Series.jsx)
- [Categories.jsx](file://src/pages/Categories.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [CategoryPage.css](file://src/pages/CategoryPage.css)
- [MovieGrid.css](file://src/components/MovieGrid.css)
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
This document provides comprehensive documentation for MovieStream's series type definitions and television content categorization system. It explains the SERIES_TYPES enumeration, the type system architecture, parameter encoding requirements, and integration with the getSeries function. The guide includes practical examples of series type usage, content filtering patterns, and category-specific content discovery workflows. It also highlights the differences between series and movie type systems and offers guidance on selecting appropriate series categories for content browsing.

## Project Structure
The series categorization system spans several React components and a centralized API service module. The key files involved are:
- API service module defining type enumerations and HTTP client utilities
- Series page component implementing category tabs and pagination
- Categories page component exposing navigation to series categories
- MovieGrid and MovieCard components rendering series content
- CSS styles supporting responsive layouts and interactive elements

```mermaid
graph TB
subgraph "UI Pages"
Series["Series.jsx"]
Categories["Categories.jsx"]
Movies["Movies.jsx"]
end
subgraph "Components"
MovieGrid["MovieGrid.jsx"]
MovieCard["MovieCard.jsx"]
end
subgraph "Services"
API["api.js"]
end
subgraph "Styles"
CatCSS["CategoryPage.css"]
GridCSS["MovieGrid.css"]
end
Categories --> Series
Series --> API
Series --> MovieGrid
MovieGrid --> MovieCard
Series -.-> CatCSS
MovieGrid -.-> GridCSS
```

**Diagram sources**
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Movies.jsx:1-179](file://src/pages/Movies.jsx#L1-L179)
- [api.js:1-195](file://src/services/api.js#L1-L195)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [CategoryPage.css:1-77](file://src/pages/CategoryPage.css#L1-L77)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

**Section sources**
- [Series.jsx:1-99](file://src/pages/Series.jsx#L1-L99)
- [Categories.jsx:1-79](file://src/pages/Categories.jsx#L1-L79)
- [Movies.jsx:1-179](file://src/pages/Movies.jsx#L1-L179)
- [api.js:1-195](file://src/services/api.js#L1-L195)
- [MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [MovieCard.jsx:1-74](file://src/components/MovieCard.jsx#L1-L74)
- [CategoryPage.css:1-77](file://src/pages/CategoryPage.css#L1-L77)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

## Core Components
This section documents the SERIES_TYPES enumeration and the series categorization architecture.

- SERIES_TYPES enumeration defines the available series categories and their backend identifiers:
  - Foreign series: mapped to the backend identifier used for foreign series
  - Cartoons: animated content for children and families
  - Asian series: Asian drama content
  - Turkish series: Turkish drama content
  - Latin series: Latin American series
  - Documentaries: documentary series
  - Arabic series: Arabic-language series
  - African productions: African series
  - Anime: Japanese animated series
  - Dubbed anime: Arabic-dubbed Japanese animated series

- Integration with getSeries function:
  - The getSeries function accepts a type parameter and a page parameter
  - The type parameter corresponds to the SERIES_TYPES values
  - Pagination is handled by incrementing the page parameter for subsequent requests
  - The API endpoint for series is constructed with the type and page parameters

- Parameter encoding requirements:
  - The type parameter is passed directly as a URL segment
  - The page parameter is passed as a query parameter
  - The API service includes a robust response extraction utility that handles various response formats and cleans extraneous HTML or PHP warnings before parsing JSON

- Content filtering patterns:
  - The Series page component filters content by category selection and paginates results
  - The Movies page demonstrates additional filtering patterns (e.g., excluding episodes for foreign content) that can inspire similar approaches for series content

**Section sources**
- [api.js:72-84](file://src/services/api.js#L72-L84)
- [api.js:129-149](file://src/services/api.js#L129-L149)
- [Series.jsx:6-16](file://src/pages/Series.jsx#L6-L16)
- [Series.jsx:30-55](file://src/pages/Series.jsx#L30-L55)
- [Movies.jsx:91-109](file://src/pages/Movies.jsx#L91-L109)

## Architecture Overview
The series categorization system follows a modular architecture:
- Centralized type definitions in the API service module
- Page-level components managing state and user interactions
- Shared components for rendering content grids and individual cards
- CSS modules providing responsive layouts and styling

```mermaid
sequenceDiagram
participant User as "User"
participant SeriesPage as "Series.jsx"
participant APIService as "api.js : getSeries"
participant API as "External API"
participant Grid as "MovieGrid.jsx"
participant Card as "MovieCard.jsx"
User->>SeriesPage : Select category tab
SeriesPage->>SeriesPage : Update activeCategory state
SeriesPage->>APIService : Call getSeries(type, page=1)
APIService->>API : HTTP GET series.php?type=...&page=1
API-->>APIService : JSON response
APIService-->>SeriesPage : Parsed results
SeriesPage->>Grid : Render series grid
Grid->>Card : Render individual series cards
User->>SeriesPage : Click "Load more"
SeriesPage->>APIService : Call getSeries(type, page=n)
APIService->>API : HTTP GET series.php?type=...&page=n
API-->>APIService : JSON response
APIService-->>SeriesPage : Parsed results
SeriesPage->>Grid : Append new items
```

**Diagram sources**
- [Series.jsx:18-55](file://src/pages/Series.jsx#L18-L55)
- [api.js:129-149](file://src/services/api.js#L129-L149)
- [MovieGrid.jsx:4-54](file://src/components/MovieGrid.jsx#L4-L54)
- [MovieCard.jsx:26-70](file://src/components/MovieCard.jsx#L26-L70)

## Detailed Component Analysis

### SERIES_TYPES Enumeration
The SERIES_TYPES enumeration centralizes all series category identifiers used across the application. Each key maps to a backend identifier that the external API expects.

```mermaid
classDiagram
class SERIES_TYPES {
+string foreign
+string cartoon
+string asian
+string turkish
+string latin
+string documentary
+string arabic
+string african
+string anime
+string animeDubbed
}
```

**Diagram sources**
- [api.js:72-84](file://src/services/api.js#L72-L84)

**Section sources**
- [api.js:72-84](file://src/services/api.js#L72-L84)

### Series Page Component
The Series page component manages category selection, pagination, and content rendering for series content.

Key behaviors:
- Maintains active category state and initializes to foreign series
- Implements category tabs displaying localized labels
- Handles pagination with page state and "Load more" functionality
- Renders series content using MovieGrid component

```mermaid
flowchart TD
Start(["Series Page Mount"]) --> Init["Initialize state:<br/>activeCategory=foreign<br/>page=1<br/>loading=true"]
Init --> Fetch["fetchSeries(activeCategory, 1)"]
Fetch --> Loading["Set loading=true"]
Loading --> APICall["Call getSeries(type, page)"]
APICall --> Parse["Parse API response"]
Parse --> Update["Update series state"]
Update --> CheckMore{"Has more items?"}
CheckMore --> |Yes| EnableLoad["Enable 'Load more'"]
CheckMore --> |No| DisableLoad["Disable 'Load more'"]
EnableLoad --> End(["Render grid"])
DisableLoad --> End
```

**Diagram sources**
- [Series.jsx:18-55](file://src/pages/Series.jsx#L18-L55)

**Section sources**
- [Series.jsx:18-99](file://src/pages/Series.jsx#L18-L99)

### Categories Page Integration
The Categories page provides navigation to series categories and stores selected category in local storage for later retrieval.

Key behaviors:
- Defines series categories with icons, labels, and descriptions
- Navigates to the Series page upon category selection
- Stores selected series category in local storage

**Section sources**
- [Categories.jsx:17-24](file://src/pages/Categories.jsx#L17-L24)
- [Categories.jsx:57-70](file://src/pages/Categories.jsx#L57-L70)

### Content Rendering Components
The MovieGrid and MovieCard components handle the presentation of series content.

MovieGrid:
- Handles loading states with skeleton UI
- Displays empty state when no results are available
- Renders a responsive grid of MovieCard components
- Supports both movie and series types

MovieCard:
- Extracts and cleans titles by removing prefixes/suffixes
- Displays images with fallback placeholders
- Shows ratings, years, and durations when available
- Links to watch pages with encoded URLs

**Section sources**
- [MovieGrid.jsx:4-54](file://src/components/MovieGrid.jsx#L4-L54)
- [MovieCard.jsx:5-70](file://src/components/MovieCard.jsx#L5-L70)

### API Integration and Parameter Encoding
The API service module provides the getSeries function and response extraction utilities.

Key aspects:
- Base API endpoint configuration
- Response extraction utility that handles various response formats
- getSeries function constructing URLs with type and page parameters
- Parameter encoding for URLs and query strings

```mermaid
sequenceDiagram
participant Series as "Series.jsx"
participant API as "api.js : getSeries"
participant Ext as "External API"
Series->>API : getSeries(type, page)
API->>API : Construct URL : series.php?type=...&page=...
API->>Ext : HTTP GET
Ext-->>API : Raw response (may include HTML/PHP warnings)
API->>API : extractJsonFromResponse()
API->>API : Parse JSON and normalize structure
API-->>Series : Normalized results array
```

**Diagram sources**
- [api.js:129-149](file://src/services/api.js#L129-L149)
- [api.js:15-54](file://src/services/api.js#L15-L54)

**Section sources**
- [api.js:1-195](file://src/services/api.js#L1-L195)

## Dependency Analysis
The series categorization system exhibits clear separation of concerns with well-defined dependencies.

```mermaid
graph TB
API["api.js:SERIES_TYPES, getSeries"] --> Series["Series.jsx"]
API --> Categories["Categories.jsx"]
Series --> MovieGrid["MovieGrid.jsx"]
MovieGrid --> MovieCard["MovieCard.jsx"]
Series --> Styles["CategoryPage.css"]
MovieGrid --> GridStyles["MovieGrid.css"]
```

**Diagram sources**
- [api.js:72-84](file://src/services/api.js#L72-L84)
- [Series.jsx:1-4](file://src/pages/Series.jsx#L1-L4)
- [Categories.jsx:1-4](file://src/pages/Categories.jsx#L1-L4)
- [MovieGrid.jsx:1-3](file://src/components/MovieGrid.jsx#L1-L3)
- [MovieCard.jsx:1-4](file://src/components/MovieCard.jsx#L1-L4)
- [CategoryPage.css:1-77](file://src/pages/CategoryPage.css#L1-L77)
- [MovieGrid.css:1-55](file://src/components/MovieGrid.css#L1-L55)

**Section sources**
- [api.js:72-84](file://src/services/api.js#L72-L84)
- [Series.jsx:1-4](file://src/pages/Series.jsx#L1-L4)
- [Categories.jsx:1-4](file://src/pages/Categories.jsx#L1-L4)
- [MovieGrid.jsx:1-3](file://src/components/MovieGrid.jsx#L1-L3)
- [MovieCard.jsx:1-4](file://src/components/MovieCard.jsx#L1-L4)

## Performance Considerations
- Pagination efficiency: The Series page implements incremental loading with page-based pagination, reducing initial payload sizes and improving perceived performance.
- Response normalization: The API service's response extraction utility reduces network overhead by cleaning and normalizing responses before they reach UI components.
- Lazy loading: MovieCard components use lazy loading for images, improving initial render performance.
- CSS-in-JS alternatives: Consider extracting CSS into separate files for better caching and performance in production builds.

## Troubleshooting Guide
Common issues and resolutions:

- Series not loading:
  - Verify the active category matches a valid SERIES_TYPES value
  - Check network connectivity and API endpoint accessibility
  - Inspect browser console for error messages during API calls

- Pagination problems:
  - Ensure page state increments correctly on "Load more" clicks
  - Verify hasMore logic aligns with API response lengths
  - Confirm that page parameter is properly passed to getSeries

- Content filtering issues:
  - Compare category labels with backend identifiers
  - Verify that response extraction handles all possible response formats
  - Check for encoding issues with special characters in titles or URLs

- Styling inconsistencies:
  - Review CategoryPage.css and MovieGrid.css for responsive breakpoints
  - Ensure media queries adapt appropriately to different screen sizes

**Section sources**
- [Series.jsx:30-55](file://src/pages/Series.jsx#L30-L55)
- [api.js:15-54](file://src/services/api.js#L15-L54)
- [CategoryPage.css:56-76](file://src/pages/CategoryPage.css#L56-L76)
- [MovieGrid.css:30-54](file://src/components/MovieGrid.css#L30-L54)

## Conclusion
The MovieStream series categorization system provides a robust foundation for organizing and browsing television content. The SERIES_TYPES enumeration ensures consistent identification of content categories, while the getSeries function and pagination logic enable efficient content discovery. The modular architecture allows for easy extension of categories and integration with additional features. By following the guidelines outlined in this document, developers can effectively implement and maintain the series categorization system while providing an excellent user experience for content browsing.