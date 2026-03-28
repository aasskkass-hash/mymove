# Content Detail & Link Endpoints

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [Watch.jsx](file://src/pages/Watch.jsx)
- [App.jsx](file://src/App.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [Home.jsx](file://src/pages/Home.jsx)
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
This document explains MovieStream’s content detail retrieval and streaming link endpoints, focusing on the getContentDetails function and the '/link.php?link=encodedUrl' endpoint. It covers parameter encoding requirements, response parsing for inconsistent API outputs, media link extraction, streaming URL processing, integration with video player components, download link management, cross-platform compatibility considerations, practical examples, error handling for invalid links, and performance optimization for media loading.

## Project Structure
The application is a React SPA using Vite. The content detail flow spans routing, API service, and page rendering components.

```mermaid
graph TB
subgraph "Routing"
R1["App.jsx<br/>Defines routes including /watch/:link"]
end
subgraph "Pages"
P1["Watch.jsx<br/>Fetches and renders content details"]
P2["Home.jsx<br/>Displays featured content"]
end
subgraph "Services"
S1["api.js<br/>Axios client + endpoints"]
end
subgraph "Components"
C1["MovieCard.jsx<br/>Encodes link for navigation"]
end
R1 --> P1
R1 --> P2
P1 --> S1
P2 --> S1
C1 --> R1
C1 --> S1
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Home.jsx:7-47](file://src/pages/Home.jsx#L7-L47)
- [api.js:151-169](file://src/services/api.js#L151-L169)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)

**Section sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [package.json:1-26](file://package.json#L1-L26)

## Core Components
- API service layer encapsulates base URL, request configuration, and response parsing helpers.
- Content detail retrieval uses getContentDetails with URL-encoded parameters.
- Page-level parsing extracts JSON from mixed HTML/PHP responses.
- Video player integration uses an iframe with sandbox attributes for security.
- Download link management displays normalized arrays of downloadable links.

**Section sources**
- [api.js:4-12](file://src/services/api.js#L4-L12)
- [api.js:151-169](file://src/services/api.js#L151-L169)
- [Watch.jsx:5-26](file://src/pages/Watch.jsx#L5-L26)
- [Watch.jsx:108-158](file://src/pages/Watch.jsx#L108-L158)
- [Watch.jsx:160-191](file://src/pages/Watch.jsx#L160-L191)

## Architecture Overview
The content detail pipeline follows a predictable flow: route parameter decoding, API call with URL encoding, robust response parsing, and UI rendering with fallbacks.

```mermaid
sequenceDiagram
participant U as "User"
participant R as "Router (App.jsx)"
participant W as "Watch Page"
participant A as "API Service (api.js)"
participant S as "External API"
U->>R : Navigate to "/watch/ : link"
R->>W : Render Watch with params
W->>W : Decode link parameter
W->>A : getContentDetails(decodedLink)
A->>S : GET /egydead/link.php?link=encodedLink
S-->>A : Mixed HTML + JSON response
A->>A : extractJsonFromResponse()
A-->>W : Parsed JSON object
W->>W : Normalize servers/downloads
W-->>U : Render iframe + download buttons
```

**Diagram sources**
- [App.jsx:22](file://src/App.jsx#L22)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [api.js:151-169](file://src/services/api.js#L151-L169)

## Detailed Component Analysis

### getContentDetails Implementation
- Endpoint: /egydead/link.php?link={encoded_link}
- Parameter encoding: The function URL-encodes the incoming link before constructing the request.
- Response parsing: The API service strips HTML/PHP warnings and extracts the first JSON object or array from the response body.
- Error handling: Returns null on failure, allowing the caller to decide how to handle missing data.

```mermaid
flowchart TD
Start(["Call getContentDetails(link)"]) --> Encode["Encode link with encodeURIComponent()"]
Encode --> BuildURL["Build URL: /egydead/link.php?link=encodedLink"]
BuildURL --> Request["HTTP GET via Axios"]
Request --> Parse["extractJsonFromResponse(response.data)"]
Parse --> Success{"Parsed JSON?"}
Success --> |Yes| ReturnData["Return parsed object/array"]
Success --> |No| ReturnNull["Return null"]
ReturnData --> End(["Done"])
ReturnNull --> End
```

**Diagram sources**
- [api.js:151-169](file://src/services/api.js#L151-L169)
- [api.js:14-54](file://src/services/api.js#L14-L54)

**Section sources**
- [api.js:151-169](file://src/services/api.js#L151-L169)
- [api.js:14-54](file://src/services/api.js#L14-L54)

### Content Detail Response Parsing
- Mixed HTML/PHP warning handling: The parser removes HTML tags and attempts to locate the first JSON object or array in the response string.
- Fallback behavior: If parsing fails, the original data is returned for downstream handling.

```mermaid
flowchart TD
In(["Raw response data"]) --> TypeCheck{"Is data object/array?"}
TypeCheck --> |Yes| ReturnDirect["Return as-is"]
TypeCheck --> |No| StringCheck{"Is data string?"}
StringCheck --> |No| Warn["Warn and return original"]
StringCheck --> |Yes| StripHTML["Strip HTML/PHP warnings"]
StripHTML --> FindObj["Find first '{ ... }'"]
FindObj --> TryParseObj{"Can parse object?"}
TryParseObj --> |Yes| ReturnObj["Return parsed object"]
TryParseObj --> |No| FindArr["Find first '[ ... ]'"]
FindArr --> TryParseArr{"Can parse array?"}
TryParseArr --> |Yes| ReturnArr["Return parsed array"]
TryParseArr --> |No| Warn
```

**Diagram sources**
- [api.js:14-54](file://src/services/api.js#L14-L54)

**Section sources**
- [api.js:14-54](file://src/services/api.js#L14-L54)

### Media Link Extraction and Streaming URL Processing
- Servers normalization: The watch page normalizes potential server containers into arrays and filters for Forafile servers.
- Primary server selection: Uses the first filtered server link for the main iframe.
- Cross-origin considerations: The iframe uses sandbox attributes to limit capabilities while enabling scripts and forms.

```mermaid
flowchart TD
RawData["Content details object"] --> Normalize["normalizeArray(servers/watch/player)"]
Normalize --> Filter["Filter by name or link containing 'fora'/'forafile'"]
Filter --> HasServers{"Any servers left?"}
HasServers --> |Yes| Select["Select first server"]
HasServers --> |No| NoServers["Render 'No servers' message"]
Select --> Iframe["Render iframe with sandbox"]
Iframe --> OpenNew["Open in new window button"]
```

**Diagram sources**
- [Watch.jsx:74-87](file://src/pages/Watch.jsx#L74-L87)
- [Watch.jsx:108-158](file://src/pages/Watch.jsx#L108-L158)

**Section sources**
- [Watch.jsx:74-87](file://src/pages/Watch.jsx#L74-L87)
- [Watch.jsx:108-158](file://src/pages/Watch.jsx#L108-L158)

### Download Link Management
- Normalization: Converts server containers into arrays for consistent handling.
- Rendering: Displays buttons for each download link, opening in a new tab when available.

```mermaid
flowchart TD
DLData["downloads/download/links"] --> NormalizeDL["normalizeArray()"]
NormalizeDL --> Map["Map to buttons"]
Map --> Click{"Click download?"}
Click --> |Yes| Open["window.open(link,'_blank')"]
Click --> |No| Alert["Alert 'Download link unavailable'"]
```

**Diagram sources**
- [Watch.jsx:85-87](file://src/pages/Watch.jsx#L85-L87)
- [Watch.jsx:160-191](file://src/pages/Watch.jsx#L160-L191)

**Section sources**
- [Watch.jsx:85-87](file://src/pages/Watch.jsx#L85-L87)
- [Watch.jsx:160-191](file://src/pages/Watch.jsx#L160-L191)

### Cross-Platform Compatibility Considerations
- Routing: Uses React Router DOM for navigation.
- Iframe sandbox: Limits iframe capabilities while allowing necessary features for embedded players.
- New window opening: Provides an alternative viewing experience with explicit dimensions.

**Section sources**
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [Watch.jsx:120-127](file://src/pages/Watch.jsx#L120-L127)
- [Watch.jsx:132-151](file://src/pages/Watch.jsx#L132-L151)

### Practical Examples
- Navigating to a content detail page:
  - Route: /watch/:link
  - Example: /watch/encodedLink
- Encoded link construction:
  - The API service URL-encodes the link before sending it to the backend.

**Section sources**
- [App.jsx:22](file://src/App.jsx#L22)
- [api.js:155-156](file://src/services/api.js#L155-L156)

## Dependency Analysis
- External dependencies include React, React Router DOM, Axios, and Lucide React icons.
- Internal dependencies:
  - App.jsx defines routes and includes Watch.jsx.
  - MovieCard.jsx encodes links for navigation to Watch.jsx.
  - Watch.jsx depends on getContentDetails from api.js and performs local parsing.

```mermaid
graph LR
Pkg["package.json<br/>Dependencies"] --> React["React"]
Pkg --> Router["React Router DOM"]
Pkg --> Axios["Axios"]
Pkg --> Icons["Lucide React"]
App["App.jsx"] --> Watch["Watch.jsx"]
MovieCard["MovieCard.jsx"] --> App
Watch --> API["api.js"]
API --> Axios
```

**Diagram sources**
- [package.json:11-17](file://package.json#L11-L17)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)
- [Watch.jsx:3-3](file://src/pages/Watch.jsx#L3-L3)
- [api.js:1-1](file://src/services/api.js#L1-L1)

**Section sources**
- [package.json:11-17](file://package.json#L11-L17)
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)
- [Watch.jsx:3-3](file://src/pages/Watch.jsx#L3-L3)
- [api.js:1-1](file://src/services/api.js#L1-L1)

## Performance Considerations
- Lazy image loading: MovieCard uses the loading attribute to defer images until they are near the viewport.
- Skeleton UI: MovieGrid renders skeleton placeholders during loading states.
- Parallel data fetching: Home page fetches multiple content categories concurrently.
- Timeout configuration: Axios client sets a 30-second timeout to prevent hanging requests.

**Section sources**
- [MovieCard.jsx:36-40](file://src/components/MovieCard.jsx#L36-L40)
- [MovieGrid.jsx:5-24](file://src/components/MovieGrid.jsx#L5-L24)
- [Home.jsx:19-24](file://src/pages/Home.jsx#L19-L24)
- [api.js:6-12](file://src/services/api.js#L6-L12)

## Troubleshooting Guide
- Invalid or malformed links:
  - The API service logs errors and returns null. The Watch page handles missing data gracefully.
- Mixed HTML/PHP warnings in responses:
  - The parser attempts to extract JSON from the response string and falls back to returning the raw data if parsing fails.
- CORS and cross-origin issues:
  - The external API endpoint is accessed directly. If encountering CORS problems, consider adding a reverse proxy or adjusting browser security policies.
- Inconsistent API output shapes:
  - The Watch page normalizes server and download containers into arrays regardless of the field names used by the API.
- Streaming URL not playable:
  - The page filters servers to Forafile. If none are present, it informs the user and suggests opening in a new window.

**Section sources**
- [api.js:165-168](file://src/services/api.js#L165-L168)
- [Watch.jsx:66-67](file://src/pages/Watch.jsx#L66-L67)
- [Watch.jsx:153-158](file://src/pages/Watch.jsx#L153-L158)
- [Watch.jsx:79-83](file://src/pages/Watch.jsx#L79-L83)

## Conclusion
The content detail retrieval and streaming link endpoints are implemented with robust parameter encoding, resilient response parsing, and clear separation of concerns between routing, services, and presentation. The Watch page provides a secure iframe-based player experience with download link support, while the API service handles inconsistent responses and timeouts. Following the outlined practices ensures reliable media loading and cross-platform compatibility.