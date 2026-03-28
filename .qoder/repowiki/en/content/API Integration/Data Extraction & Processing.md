# Data Extraction & Processing

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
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
This document explains the data extraction and processing utilities used in MovieStream’s API layer. It focuses on the extractJsonFromResponse function that normalizes inconsistent API responses, cleans HTML fragments, and parses JSON safely. It also documents how different response formats (objects, arrays, and mixed content) are handled across search, movie, series, and content-detail endpoints. The guide includes examples of malformed responses, fallback strategies, and debugging approaches for API response inconsistencies.

## Project Structure
The data extraction logic resides primarily in the API service module and is consumed by React pages and components. The structure emphasizes separation of concerns:
- API service encapsulates HTTP requests and response normalization.
- Pages orchestrate data fetching and pass normalized data to components.
- Components render lists and details using a unified data model.

```mermaid
graph TB
subgraph "Pages"
P_Home["Home.jsx"]
P_Search["Search.jsx"]
P_Movies["Movies.jsx"]
P_Series["Series.jsx"]
P_Watch["Watch.jsx"]
end
subgraph "Components"
C_Grid["MovieGrid.jsx"]
C_Card["MovieCard.jsx"]
end
subgraph "Services"
S_Api["api.js"]
end
P_Home --> S_Api
P_Search --> S_Api
P_Movies --> S_Api
P_Series --> S_Api
P_Watch --> S_Api
P_Home --> C_Grid
P_Search --> C_Grid
P_Movies --> C_Grid
P_Series --> C_Grid
C_Grid --> C_Card
```

**Diagram sources**
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)

**Section sources**
- [api.js](file://src/services/api.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)

## Core Components
- extractJsonFromResponse: Normalizes API responses by removing HTML/PHP warnings and extracting embedded JSON objects or arrays.
- searchContent, getMovies, getSeries, getContentDetails: API wrappers that call extractJsonFromResponse and return consistent data structures.
- normalizeArray and extractJsonFromResponse (Watch): Additional helpers in the watch page to further normalize and parse content details.

Key behaviors:
- If the response is already an object or array, it is returned unchanged.
- If the response is a string, HTML/PHP warnings are stripped, then the function attempts to locate and parse the first JSON object or array.
- Fallbacks return the original data or null when parsing fails, preventing crashes.

**Section sources**
- [api.js](file://src/services/api.js)
- [Watch.jsx](file://src/pages/Watch.jsx)

## Architecture Overview
The API layer follows a consistent pattern:
- Axios client configured with timeouts and headers.
- Centralized response extraction and normalization.
- Page-level handlers that adapt normalized data to UI needs.

```mermaid
sequenceDiagram
participant UI as "React Page"
participant API as "Axios Client"
participant Util as "extractJsonFromResponse"
participant Model as "Normalized Data"
UI->>API : GET endpoint
API-->>UI : Raw response (string/object/array)
UI->>Util : extractJsonFromResponse(raw)
Util-->>UI : Normalized object/array
UI->>Model : Use normalized data for rendering
```

**Diagram sources**
- [api.js](file://src/services/api.js)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)

## Detailed Component Analysis

### extractJsonFromResponse Utility
Purpose: Normalize API responses that may include HTML/PHP warnings and embedded JSON.

Processing logic:
- If input is already an array or object, return it as-is.
- If input is a string:
  - Remove HTML tags commonly produced by the backend (e.g., line breaks, bold, italic).
  - Attempt to locate the first JSON object by scanning for braces and parse it.
  - If parsing fails, attempt to locate the first JSON array by scanning for brackets and parse it.
- On failure, log warnings and return the original data.

```mermaid
flowchart TD
Start(["Function Entry"]) --> CheckType["Is input array or object?"]
CheckType --> |Yes| ReturnOriginal["Return input unchanged"]
CheckType --> |No| IsString{"Is input a string?"}
IsString --> |No| ReturnOriginal
IsString --> |Yes| StripHTML["Strip HTML/PHP warnings"]
StripHTML --> FindObj["Find first '{' and '}'"]
FindObj --> HasObj{"Found object?"}
HasObj --> |Yes| ParseObj["Try JSON.parse(object substring)"]
ParseObj --> ParseOK{"Parse success?"}
ParseOK --> |Yes| ReturnObj["Return parsed object"]
ParseOK --> |No| FindArr["Find first '[' and ']'"]
HasObj --> |No| FindArr
FindArr --> HasArr{"Found array?"}
HasArr --> |Yes| ParseArr["Try JSON.parse(array substring)"]
ParseArr --> ReturnArr["Return parsed array"]
HasArr --> |No| Warn["Log warning and return original"]
ReturnOriginal --> End(["Function Exit"])
ReturnObj --> End
ReturnArr --> End
Warn --> End
```

**Diagram sources**
- [api.js](file://src/services/api.js)

**Section sources**
- [api.js](file://src/services/api.js)

### API Wrappers and Response Handling
- searchContent: Calls the search endpoint, applies extractJsonFromResponse, and normalizes results by checking for a results key.
- getMovies/getSeries: Fetch lists, apply extractJsonFromResponse, and return arrays directly.
- getContentDetails: Fetches details, applies extractJsonFromResponse, and returns the parsed object.

```mermaid
sequenceDiagram
participant Page as "Search/Movies/Series Page"
participant API as "API Wrapper"
participant Proxy as "Proxy/Real API"
participant Util as "extractJsonFromResponse"
Page->>API : searchContent/getMovies/getSeries/getContentDetails
API->>Proxy : HTTP GET
Proxy-->>API : Raw response (string/object/array)
API->>Util : extractJsonFromResponse(raw)
Util-->>API : Normalized object/array
API-->>Page : Normalized data
```

**Diagram sources**
- [api.js](file://src/services/api.js)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)

**Section sources**
- [api.js](file://src/services/api.js)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)

### Page-Level Data Normalization
While the API layer centralizes normalization, pages sometimes apply additional checks to ensure consistent shapes for rendering:

- Home: Expects arrays directly from getMovies/getSeries and slices to limit items.
- Movies: Handles arrays, strings containing arrays, nested arrays, and objects by converting to arrays and filtering out episodes.
- Series: Expects arrays directly.
- Search: Handles arrays, objects with results, and objects with movies keys.

```mermaid
flowchart TD
A["Raw API Data"] --> B{"Type?"}
B --> |Array| UseDirectly["Use as-is"]
B --> |String| ParseString["Locate JSON substring<br/>and parse"]
B --> |Object| CheckKeys["Check keys:<br/>results/movies/data"]
CheckKeys --> |results| UseResults["Use data.results"]
CheckKeys --> |movies| UseMovies["Use data.movies"]
CheckKeys --> |data| UseDataArray["Use data.data"]
CheckKeys --> |Other| ConvertToArr["Convert object values to array"]
UseDirectly --> Done(["Normalized Array/Object"])
ParseString --> Done
UseResults --> Done
UseMovies --> Done
UseDataArray --> Done
ConvertToArr --> Done
```

**Diagram sources**
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Series.jsx](file://src/pages/Series.jsx)

**Section sources**
- [Home.jsx](file://src/pages/Home.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Search.jsx](file://src/pages/Search.jsx)

### Watch Page Details Processing
The watch page includes its own extractJsonFromResponse and normalizeArray helpers to process content details:
- extractJsonFromResponse: Simplified version focusing on locating and parsing the first JSON object.
- normalizeArray: Converts any object into an array of its values for uniform downstream processing.
- Filtering: Servers are filtered to Forafile links; downloads are normalized and rendered.

```mermaid
sequenceDiagram
participant Watch as "Watch Page"
participant API as "getContentDetails"
participant Util1 as "extractJsonFromResponse (Watch)"
participant Util2 as "normalizeArray (Watch)"
Watch->>API : getContentDetails(link)
API-->>Watch : Raw response (string/object)
Watch->>Util1 : extractJsonFromResponse(raw)
Util1-->>Watch : Parsed object or null
Watch->>Util2 : normalizeArray(servers/downloads)
Util2-->>Watch : Arrays for rendering
```

**Diagram sources**
- [Watch.jsx](file://src/pages/Watch.jsx)

**Section sources**
- [Watch.jsx](file://src/pages/Watch.jsx)

## Dependency Analysis
External dependencies relevant to data extraction:
- axios: HTTP client used by the API service.
- lucide-react: Icons used in UI components.
- react, react-dom, react-router-dom: UI framework and routing.

```mermaid
graph LR
Dep_Axios["axios"] --> Service["api.js"]
Dep_Lucide["lucide-react"] --> Components["MovieGrid.jsx / MovieCard.jsx"]
Dep_Router["react-router-dom"] --> Pages["Home.jsx / Search.jsx / Movies.jsx / Series.jsx / Watch.jsx"]
Dep_React["react / react-dom"] --> Pages
```

**Diagram sources**
- [package.json](file://package.json)
- [api.js](file://src/services/api.js)
- [MovieGrid.jsx](file://src/components/MovieGrid.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Series.jsx](file://src/pages/Series.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)

**Section sources**
- [package.json](file://package.json)

## Performance Considerations
- Early return for arrays/objects avoids unnecessary parsing overhead.
- extractJsonFromResponse performs minimal string operations and targeted substring parsing, reducing cost.
- Parallel fetching in Home reduces total latency for initial content.
- Filtering and slicing in pages limit DOM rendering workload.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Malformed responses with HTML/PHP warnings:
  - Symptom: Strings containing HTML tags and JSON fragments.
  - Resolution: extractJsonFromResponse strips HTML and extracts the first JSON object or array.
- Mixed response shapes:
  - Symptom: Objects with results/movies/data keys.
  - Resolution: Pages check for these keys and normalize to arrays before rendering.
- Parsing failures:
  - Symptom: JSON.parse errors or empty results.
  - Resolution: Functions log warnings and return safe defaults (empty arrays/null), preventing crashes.
- Debugging tips:
  - Enable console logs around extractJsonFromResponse and page-level normalization to inspect raw and normalized data.
  - Verify endpoint URLs and proxy configuration when CORS issues occur.

**Section sources**
- [api.js](file://src/services/api.js)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)

## Conclusion
MovieStream’s API layer employs a robust, layered approach to data extraction and normalization. The extractJsonFromResponse utility handles HTML/PHP noise and embedded JSON, while page-level logic adapts diverse response formats into consistent data structures for rendering. This design improves resilience against backend inconsistencies and simplifies UI development.