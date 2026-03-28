# Watch Page

<cite>
**Referenced Files in This Document**
- [Watch.jsx](file://src/pages/Watch.jsx)
- [Watch.css](file://src/pages/Watch.css)
- [api.js](file://src/services/api.js)
- [App.jsx](file://src/App.jsx)
- [MovieCard.jsx](file://src/components/MovieCard.jsx)
- [Hero.jsx](file://src/components/Hero.jsx)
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
The Watch page component is the central hub for video playback and content viewing experience. It integrates with external content APIs to fetch detailed metadata, filters and renders playable video sources, and manages download links for offline access. The component emphasizes a streamlined viewing experience with responsive design, ensuring optimal presentation across desktop and mobile devices.

## Project Structure
The Watch page is part of the routing system and relies on shared components and services:
- Routing: The route `/watch/:link` renders the Watch page.
- Data fetching: The `getContentDetails` service retrieves content metadata from the external API.
- Content rendering: The Watch component parses and displays content details, video players, and download links.
- Navigation: Users reach the Watch page via navigation components (e.g., Hero buttons and MovieCard links).

```mermaid
graph TB
App["App.jsx<br/>Defines routes including '/watch/:link'"] --> Watch["Watch.jsx<br/>Watch page component"]
Watch --> API["api.js<br/>getContentDetails()"]
Watch --> MovieCard["MovieCard.jsx<br/>Navigation to watch page"]
Watch --> Hero["Hero.jsx<br/>Navigation to watch page"]
```

**Diagram sources**
- [App.jsx:22](file://src/App.jsx#L22)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [api.js:162-181](file://src/services/api.js#L162-L181)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)
- [Hero.jsx:72-87](file://src/components/Hero.jsx#L72-L87)

**Section sources**
- [App.jsx:22](file://src/App.jsx#L22)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [api.js:162-181](file://src/services/api.js#L162-L181)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)
- [Hero.jsx:72-87](file://src/components/Hero.jsx#L72-L87)

## Core Components
- Watch page (Watch.jsx): Orchestrates data fetching, parsing, filtering, and rendering of video playback and download links.
- Content API service (api.js): Provides `getContentDetails` to retrieve structured content metadata from the external API.
- Navigation components (MovieCard.jsx, Hero.jsx): Generate links to the Watch page with encoded content identifiers.

Key responsibilities:
- State management: Tracks loading state and parsed content data.
- Video playback: Filters and renders the primary Forafile server iframe.
- Download handling: Presents downloadable links with quality indicators.
- Metadata display: Renders title, poster, and story content.

**Section sources**
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Watch.jsx:69-87](file://src/pages/Watch.jsx#L69-L87)
- [Watch.jsx:109-158](file://src/pages/Watch.jsx#L109-L158)
- [Watch.jsx:161-191](file://src/pages/Watch.jsx#L161-L191)
- [api.js:162-181](file://src/services/api.js#L162-L181)

## Architecture Overview
The Watch page follows a unidirectional data flow:
- Route params provide the content identifier.
- The component fetches content details via the API service.
- Data is normalized and filtered to extract playable servers and download links.
- The UI renders the primary video player and download options.

```mermaid
sequenceDiagram
participant User as "User"
participant Router as "React Router"
participant Watch as "Watch Component"
participant API as "Content API Service"
participant Player as "Video Player (iframe)"
participant Downloads as "Download Links"
User->>Router : Navigate to "/watch/ : link"
Router->>Watch : Render Watch with params
Watch->>Watch : Decode link param
Watch->>API : getContentDetails(encodedLink)
API-->>Watch : Raw content data
Watch->>Watch : Parse and normalize data
Watch->>Player : Render primary Forafile iframe
Watch->>Downloads : Render download buttons
User->>Player : Interact with playback controls
User->>Downloads : Click download link
```

**Diagram sources**
- [App.jsx:22](file://src/App.jsx#L22)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [api.js:162-181](file://src/services/api.js#L162-L181)
- [Watch.jsx:109-158](file://src/pages/Watch.jsx#L109-L158)
- [Watch.jsx:161-191](file://src/pages/Watch.jsx#L161-L191)

## Detailed Component Analysis

### Watch Component
The Watch component manages state for loading and content data, normalizes diverse API structures, filters playable servers, and renders the video player and download links.

```mermaid
flowchart TD
Start(["Mount Watch"]) --> Params["Read 'link' param"]
Params --> Fetch["Fetch content details via getContentDetails"]
Fetch --> Parse["Parse and normalize JSON"]
Parse --> FilterServers["Filter servers for 'fora'"]
FilterServers --> HasServers{"Servers found?"}
HasServers --> |Yes| RenderPlayer["Render primary iframe player"]
HasServers --> |No| NoPlayer["Display 'no servers' message"]
RenderPlayer --> RenderDownloads["Render download links"]
NoPlayer --> RenderDownloads
RenderDownloads --> End(["Complete"])
```

**Diagram sources**
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Watch.jsx:69-87](file://src/pages/Watch.jsx#L69-L87)
- [Watch.jsx:109-158](file://src/pages/Watch.jsx#L109-L158)
- [Watch.jsx:161-191](file://src/pages/Watch.jsx#L161-L191)

Key implementation highlights:
- State management: Uses React state to manage loading and parsed data.
- Data normalization: Converts arrays and objects into consistent arrays for servers and downloads.
- Filtering: Selects Forafile servers by name or URL.
- Rendering: Displays title, poster, story, primary iframe player, and download buttons.

Responsive design:
- The component’s inline styles adapt to smaller screens, while the dedicated CSS file provides additional responsive breakpoints for layout adjustments.

**Section sources**
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Watch.jsx:69-87](file://src/pages/Watch.jsx#L69-L87)
- [Watch.jsx:109-158](file://src/pages/Watch.jsx#L109-L158)
- [Watch.jsx:161-191](file://src/pages/Watch.jsx#L161-L191)
- [Watch.css:325-381](file://src/pages/Watch.css#L325-L381)

### Content API Integration
The Watch component relies on the content API service to retrieve structured data. The service handles CORS considerations and extracts JSON from mixed responses.

```mermaid
sequenceDiagram
participant Watch as "Watch Component"
participant API as "api.js"
participant Proxy as "CORS Proxy"
participant External as "External API"
Watch->>API : getContentDetails(link)
API->>Proxy : GET /link.php?link=encodedLink
Proxy->>External : Forward request
External-->>Proxy : Mixed response (HTML + JSON)
Proxy-->>API : Response body
API->>API : Extract JSON from response
API-->>Watch : Parsed data
```

**Diagram sources**
- [Watch.jsx:49](file://src/pages/Watch.jsx#L49)
- [api.js:162-181](file://src/services/api.js#L162-L181)
- [api.js:5-10](file://src/services/api.js#L5-L10)

Implementation notes:
- JSON extraction: Removes extraneous HTML and extracts the first encountered JSON object or array.
- CORS handling: Supports optional proxy usage for cross-origin requests.

**Section sources**
- [Watch.jsx:49](file://src/pages/Watch.jsx#L49)
- [api.js:162-181](file://src/services/api.js#L162-L181)
- [api.js:20-60](file://src/services/api.js#L20-L60)
- [api.js:5-10](file://src/services/api.js#L5-L10)

### Navigation to Watch Page
Users navigate to the Watch page from other parts of the application via navigation components that encode the content link.

```mermaid
sequenceDiagram
participant Hero as "Hero Component"
participant MovieCard as "MovieCard Component"
participant Router as "React Router"
participant Watch as "Watch Component"
Hero->>Router : Link to "/watch/ : encodedLink"
MovieCard->>Router : Link to "/watch/ : encodedLink"
Router->>Watch : Render Watch with params
```

**Diagram sources**
- [Hero.jsx:72-87](file://src/components/Hero.jsx#L72-L87)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)
- [App.jsx:22](file://src/App.jsx#L22)

**Section sources**
- [Hero.jsx:72-87](file://src/components/Hero.jsx#L72-L87)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)
- [App.jsx:22](file://src/App.jsx#L22)

## Dependency Analysis
The Watch page depends on:
- React Router for navigation and parameter extraction.
- The content API service for data retrieval.
- Inline styles and CSS for responsive presentation.

```mermaid
graph TB
Watch["Watch.jsx"] --> Router["React Router (useParams)"]
Watch --> API["api.js (getContentDetails)"]
Watch --> CSS["Watch.css (responsive styles)"]
Hero["Hero.jsx"] --> Router
MovieCard["MovieCard.jsx"] --> Router
```

**Diagram sources**
- [Watch.jsx:1-3](file://src/pages/Watch.jsx#L1-L3)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Watch.css:325-381](file://src/pages/Watch.css#L325-L381)
- [Hero.jsx:72-87](file://src/components/Hero.jsx#L72-L87)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)

**Section sources**
- [Watch.jsx:1-3](file://src/pages/Watch.jsx#L1-L3)
- [Watch.jsx:37-64](file://src/pages/Watch.jsx#L37-L64)
- [Watch.css:325-381](file://src/pages/Watch.css#L325-L381)
- [Hero.jsx:72-87](file://src/components/Hero.jsx#L72-L87)
- [MovieCard.jsx:27-31](file://src/components/MovieCard.jsx#L27-L31)

## Performance Considerations
- Lazy loading images: The MovieCard component demonstrates lazy loading and fallback handling for missing images, which can inspire similar optimizations in the Watch component for posters.
- Efficient filtering: The server filtering logic runs once per render; caching or memoization could reduce repeated computations if the dataset grows.
- Responsive sizing: The CSS provides media queries to adjust layout and typography for various screen sizes, minimizing layout shifts and improving perceived performance.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- Empty or missing content: The component displays a loading state and a fallback message when no data is available. Verify the link parameter and network connectivity.
- JSON parsing errors: The API service includes robust JSON extraction logic. If parsing fails, inspect the raw response and ensure the external API returns valid JSON.
- CORS errors: Enable the CORS proxy setting in the API service if cross-origin requests fail.
- Video playback failures: Confirm that the filtered server list contains Forafile entries and that the iframe sandbox attributes permit necessary features.

**Section sources**
- [Watch.jsx:66-67](file://src/pages/Watch.jsx#L66-L67)
- [api.js:20-60](file://src/services/api.js#L20-L60)
- [api.js:5-10](file://src/services/api.js#L5-L10)

## Conclusion
The Watch page component delivers a focused video playback and content viewing experience by integrating external content APIs, normalizing diverse data structures, and rendering a primary video player alongside download options. Its responsive design ensures usability across devices, while the modular architecture supports maintainability and scalability.

[No sources needed since this section summarizes without analyzing specific files]