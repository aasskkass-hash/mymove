# API Service Architecture

<cite>
**Referenced Files in This Document**
- [api.js](file://src/services/api.js)
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [Home.jsx](file://src/pages/Home.jsx)
- [Search.jsx](file://src/pages/Search.jsx)
- [Movies.jsx](file://src/pages/Movies.jsx)
- [Watch.jsx](file://src/pages/Watch.jsx)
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

The MovieStream API service architecture implements a centralized API service design that provides seamless access to external movie and series content through a dual connection approach. The system addresses CORS proxy implementation challenges while maintaining flexibility for both proxy-based and direct API connections. This documentation explains the complete API service implementation, including axios instance configuration, dual API approach, error handling patterns, and performance optimization strategies.

## Project Structure

The MovieStream application follows a modular React architecture with a centralized API service layer:

```mermaid
graph TB
subgraph "Application Layer"
App[App.jsx]
Pages[Pages]
Components[Components]
end
subgraph "Service Layer"
API[API Service]
Axios[Axios Instance]
end
subgraph "External Services"
Proxy[CORS Proxy]
RealAPI[Real API]
FlaskServer[Flask Server]
end
App --> Pages
Pages --> API
API --> Axios
Axios --> Proxy
Axios --> RealAPI
Proxy --> FlaskServer
```

**Diagram sources**
- [App.jsx:11-28](file://src/App.jsx#L11-L28)
- [api.js:12-18](file://src/services/api.js#L12-L18)

**Section sources**
- [App.jsx:1-42](file://src/App.jsx#L1-L42)
- [package.json:1-26](file://package.json#L1-L26)

## Core Components

### Centralized API Service

The API service serves as the single point of contact for all external API communications, implementing a dual connection strategy:

- **Proxy-based Connection**: Uses a local Flask server proxy to handle CORS restrictions
- **Direct Connection**: Connects directly to the external API endpoint
- **Axios Configuration**: Centralized HTTP client with timeout and header settings

### Dual API Approach Implementation

The system provides two operational modes controlled by a configuration flag:

```mermaid
flowchart TD
Start([API Request]) --> CheckProxy{USE_PROXY Flag}
CheckProxy --> |true| UseProxy[Use CORS Proxy]
CheckProxy --> |false| UseDirect[Use Direct API]
UseProxy --> ProxyURL[CORS_PROXY + Endpoint]
UseDirect --> DirectURL[REAL_API + Endpoint]
ProxyURL --> MakeRequest[Make HTTP Request]
DirectURL --> MakeRequest
MakeRequest --> ExtractJSON[Extract JSON Response]
ExtractJSON --> ReturnData[Return Cleaned Data]
```

**Diagram sources**
- [api.js:5-10](file://src/services/api.js#L5-L10)
- [api.js:96-121](file://src/services/api.js#L96-L121)

**Section sources**
- [api.js:12-18](file://src/services/api.js#L12-L18)
- [api.js:92-181](file://src/services/api.js#L92-L181)

## Architecture Overview

The MovieStream API architecture implements a sophisticated dual-path communication system designed to handle CORS restrictions while maintaining flexibility for different deployment scenarios:

```mermaid
sequenceDiagram
participant Client as "React Component"
participant API as "API Service"
participant Proxy as "CORS Proxy"
participant Flask as "Flask Server"
participant RealAPI as "External API"
Client->>API : searchContent(query, page)
API->>API : Check USE_PROXY flag
alt USE_PROXY = true
API->>Proxy : GET /api/proxy?endpoint=?q=query&page=page
Proxy->>Flask : Forward request
Flask->>RealAPI : Make HTTP request
RealAPI-->>Flask : Response with HTML + JSON
Flask-->>Proxy : Cleaned JSON response
Proxy-->>API : JSON data
else USE_PROXY = false
API->>RealAPI : GET https : //api.dfkz.xo.je/egydead/?q=query&page=page
RealAPI-->>API : Response with HTML + JSON
end
API->>API : extractJsonFromResponse()
API-->>Client : Cleaned JSON data
Note over Client,RealAPI : Dual API approach with automatic response cleaning
```

**Diagram sources**
- [api.js:92-113](file://src/services/api.js#L92-L113)
- [api.js:21-60](file://src/services/api.js#L21-L60)

### HTTP Client Configuration

The axios instance is configured with specific parameters optimized for the MovieStream application:

- **Timeout**: 30,000 milliseconds (30 seconds) for reliable network operations
- **Headers**: Content-Type: application/json for standardized API communication
- **Credentials**: Disabled (withCredentials: false) for security and CORS compliance
- **Base Configuration**: Centralized setup allowing consistent behavior across all API calls

**Section sources**
- [api.js:12-18](file://src/services/api.js#L12-L18)

## Detailed Component Analysis

### API Service Module

The core API service module implements comprehensive functionality for movie and series content management:

#### Response Cleaning Mechanism

The system includes sophisticated response cleaning to handle inconsistent API responses:

```mermaid
flowchart TD
Input[Raw API Response] --> CheckType{Data Type Check}
CheckType --> |Array| ReturnArray[Return Array]
CheckType --> |Object| ReturnObject[Return Object]
CheckType --> |String| ParseString[Parse String Response]
ParseString --> RemoveHTML[Remove HTML Tags]
RemoveHTML --> FindJSON{Find JSON Pattern}
FindJSON --> |Object Found| ParseObject[Parse Object JSON]
FindJSON --> |Array Found| ParseArray[Parse Array JSON]
FindJSON --> |None Found| ReturnOriginal[Return Original Data]
ParseObject --> ReturnCleaned[Return Cleaned Object]
ParseArray --> ReturnCleaned
ReturnOriginal --> ReturnCleaned
```

**Diagram sources**
- [api.js:21-60](file://src/services/api.js#L21-L60)

#### Content Types Configuration

The service defines comprehensive content type categories for both movies and series:

**Movie Types**:
- Foreign films (agnbi)
- Cartoons
- Asian productions
- Turkish content
- Documentaries
- Dubbed content
- Islamic content
- Disney content
- Indian films
- Anime series
- Anime movies
- Arabic content

**Series Types**:
- Foreign series (agnbi)
- Cartoons
- Asian productions
- Turkish series
- Latin content
- Documentaries
- Arabic series
- African content
- Anime series
- Anime dubbed series

**Section sources**
- [api.js:63-90](file://src/services/api.js#L63-L90)

### Page Components Integration

#### Home Page Integration

The Home page demonstrates parallel API requests for optimal performance:

```mermaid
sequenceDiagram
participant Home as "Home Component"
participant API as "API Service"
participant Movies as "getMovies"
participant Series as "getSeries"
Home->>API : getMovies(foreign, 1)
Home->>API : getMovies(arabic, 1)
Home->>API : getSeries(agnbi, 1)
par Parallel Execution
API->>Movies : Fetch foreign movies
API->>Movies : Fetch arabic movies
API->>Series : Fetch series
end
Movies-->>Home : Foreign movie data
Movies-->>Home : Arabic movie data
Series-->>Home : Series data
Home->>Home : Process and display content
```

**Diagram sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:184-205](file://src/services/api.js#L184-L205)

**Section sources**
- [Home.jsx:14-47](file://src/pages/Home.jsx#L14-L47)
- [api.js:184-205](file://src/services/api.js#L184-L205)

#### Search Functionality

The search component implements pagination and flexible response handling:

```mermaid
flowchart TD
Search[User Search] --> ValidateQuery{Validate Query}
ValidateQuery --> |Valid| FetchData[Fetch Search Data]
ValidateQuery --> |Invalid| ShowEmpty[Show Empty Results]
FetchData --> MakeRequest[Make API Request]
MakeRequest --> HandleResponse{Handle Response}
HandleResponse --> |Array Response| UseDirect[Use Array Directly]
HandleResponse --> |Object with results| ExtractResults[Extract results]
HandleResponse --> |Object with movies| ExtractMovies[Extract movies]
UseDirect --> UpdateState[Update Component State]
ExtractResults --> UpdateState
ExtractMovies --> UpdateState
UpdateState --> ShowResults[Display Results]
ShowEmpty --> ShowEmpty
```

**Diagram sources**
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [api.js:92-113](file://src/services/api.js#L92-L113)

**Section sources**
- [Search.jsx:25-56](file://src/pages/Search.jsx#L25-L56)
- [api.js:92-113](file://src/services/api.js#L92-L113)

#### Movie Filtering and Processing

The Movies component implements sophisticated filtering logic:

```mermaid
flowchart TD
GetData[API Response] --> CheckFormat{Check Response Format}
CheckFormat --> |Array| UseArray[Use Array Directly]
CheckFormat --> |String| ParseString[Parse JSON from String]
CheckFormat --> |Object with data| UseDataArray[Use data.array]
CheckFormat --> |Object with results| UseResults[Use results.array]
CheckFormat --> |Other Objects| ConvertToObject[Convert to Array]
UseArray --> FilterEpisodes[Filter Out Episodes]
ParseString --> FilterEpisodes
UseDataArray --> FilterEpisodes
UseResults --> FilterEpisodes
ConvertToObject --> FilterEpisodes
FilterEpisodes --> FilterByCategory{Apply Category Filter}
FilterByCategory --> |Foreign Category| ApplyForeignFilter[Apply Foreign Filter]
FilterByCategory --> |Other Categories| SkipFilter[Skip Filter]
ApplyForeignFilter --> FinalResults[Final Movie Results]
SkipFilter --> FinalResults
```

**Diagram sources**
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)

**Section sources**
- [Movies.jsx:30-125](file://src/pages/Movies.jsx#L30-L125)

### Watch Page Implementation

The Watch page demonstrates specialized content detail extraction:

```mermaid
sequenceDiagram
participant Watch as "Watch Component"
participant API as "API Service"
participant Extractor as "Response Extractor"
Watch->>API : getContentDetails(link)
API->>Extractor : extractJsonFromResponse(data)
Extractor->>Extractor : Remove HTML tags
Extractor->>Extractor : Find JSON pattern
Extractor->>Extractor : Parse JSON
Extractor-->>API : Cleaned data object
API-->>Watch : Parsed content details
Watch->>Watch : Filter servers (Forafile only)
Watch->>Watch : Extract download links
Watch-->>Watch : Render player interface
```

**Diagram sources**
- [Watch.jsx:42-64](file://src/pages/Watch.jsx#L42-L64)
- [api.js:162-181](file://src/services/api.js#L162-L181)

**Section sources**
- [Watch.jsx:42-64](file://src/pages/Watch.jsx#L42-L64)
- [api.js:162-181](file://src/services/api.js#L162-L181)

## Dependency Analysis

The API service architecture demonstrates clear separation of concerns with minimal coupling between components:

```mermaid
graph LR
subgraph "External Dependencies"
Axios[axios ^1.6.0]
React[react ^18.2.0]
Router[react-router-dom ^6.20.0]
end
subgraph "Internal Modules"
APIService[api.js]
HomePage[Home.jsx]
SearchPage[Search.jsx]
MoviesPage[Movies.jsx]
WatchPage[Watch.jsx]
end
subgraph "Build Tools"
Vite[vite ^5.0.0]
ReactPlugin[@vitejs/plugin-react]
end
HomePage --> APIService
SearchPage --> APIService
MoviesPage --> APIService
WatchPage --> APIService
APIService --> Axios
HomePage --> React
SearchPage --> React
MoviesPage --> React
WatchPage --> React
Vite --> ReactPlugin
Vite --> React
```

**Diagram sources**
- [package.json:11-24](file://package.json#L11-L24)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

**Section sources**
- [package.json:11-24](file://package.json#L11-L24)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)

### Environment Configuration

The application uses Vite for development with configurable server settings:

- **Development Server**: Port 5173, accessible from any host
- **Preview Server**: Port 4173, accessible from any host  
- **Base Path**: Root ('/') for proper routing
- **Allowed Hosts**: Enabled for development flexibility

**Section sources**
- [vite.config.js:7-16](file://vite.config.js#L7-L16)

## Performance Considerations

### Optimized API Calls

The system implements several performance optimization strategies:

1. **Parallel Requests**: The Home page uses `Promise.all()` to fetch multiple data sets concurrently
2. **Response Caching**: Local state caching prevents redundant API calls
3. **Efficient Filtering**: Client-side filtering reduces unnecessary re-renders
4. **Lazy Loading**: Pagination ensures only necessary data is loaded

### Network Optimization

- **Timeout Configuration**: 30-second timeout prevents hanging requests
- **Minimal Headers**: Standard JSON content type reduces overhead
- **Direct Connection**: When available, bypasses proxy for improved performance
- **Response Cleaning**: Efficient JSON extraction minimizes processing overhead

### Memory Management

- **Component Cleanup**: Proper cleanup in useEffect hooks prevents memory leaks
- **State Optimization**: Selective state updates reduce re-render cycles
- **Array Filtering**: Efficient filtering prevents large DOM manipulations

## Troubleshooting Guide

### CORS Issues Resolution

The dual API approach provides multiple solutions for CORS-related problems:

**Primary Solution - Proxy Mode**:
- Enable proxy by setting `USE_PROXY = true`
- Requires Flask server running on port 5000
- Automatically handles CORS restrictions

**Secondary Solution - Direct Connection**:
- Disable proxy by setting `USE_PROXY = false`
- Direct connection to external API
- May encounter CORS restrictions in development

### Common Error Scenarios

**API Response Issues**:
- HTML content mixed with JSON responses
- Inconsistent response formats
- Server-side PHP warnings interfering with JSON parsing

**Solution**: The `extractJsonFromResponse` function automatically handles these scenarios by removing HTML tags and extracting valid JSON content.

**Network Connectivity Problems**:
- Timeout errors during API requests
- Proxy server unavailability
- External API downtime

**Solution**: Comprehensive error handling with fallback mechanisms and graceful degradation.

### Debugging Strategies

1. **Console Logging**: Extensive logging throughout API calls helps identify failure points
2. **Response Inspection**: Detailed logging of raw and processed responses
3. **Network Monitoring**: Browser developer tools for network request analysis
4. **State Tracking**: Component state logs help identify data flow issues

**Section sources**
- [api.js:21-60](file://src/services/api.js#L21-L60)
- [api.js:92-181](file://src/services/api.js#L92-L181)

## Conclusion

The MovieStream API service architecture demonstrates a robust, flexible solution for accessing external movie and series content through a centralized service layer. The dual API approach with intelligent response cleaning provides resilience against various API inconsistencies while maintaining optimal performance through parallel requests and efficient data processing.

Key architectural strengths include:
- **Centralized API Management**: Single point of control for all external communications
- **Dual Connection Strategy**: Flexible approach accommodating different deployment scenarios
- **Robust Error Handling**: Comprehensive fallback mechanisms and graceful degradation
- **Performance Optimization**: Parallel requests, efficient filtering, and memory management
- **Developer-Friendly Design**: Clear separation of concerns with intuitive component integration

The system successfully addresses CORS challenges while providing a scalable foundation for future enhancements and additional content types.