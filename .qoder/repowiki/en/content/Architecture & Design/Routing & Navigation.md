# Routing & Navigation

<cite>
**Referenced Files in This Document**
- [index.html](file://index.html)
- [package.json](file://package.json)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)
- [src/components/Navbar.css](file://src/components/Navbar.css)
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

## Introduction
This document explains MovieStream’s React Router implementation for client-side routing and navigation. It covers the HashRouter configuration, route definitions, programmatic navigation, route parameters handling, dynamic routing for content pages, navigation component implementation, responsive navigation patterns, browser history management, deep linking support, and SEO considerations for a single-page application.

## Project Structure
The routing and navigation system centers around a single entry point that wraps the app in a HashRouter, a central App component that defines routes, and a Navbar component that provides navigation links and search integration.

```mermaid
graph TB
Root["index.html<br/>Mounts #root"] --> Main["src/main.jsx<br/>HashRouter wrapper"]
Main --> App["src/App.jsx<br/>Routes + Navbar"]
App --> Home["src/pages/Home.jsx"]
App --> Movies["src/pages/Movies.jsx"]
App --> Series["src/pages/Series.jsx"]
App --> Categories["src/pages/Categories.jsx"]
App --> Search["src/pages/Search.jsx"]
App --> Watch["src/pages/Watch.jsx"]
App --> NotFound["src/App.jsx<br/>404 fallback"]
Navbar["src/components/Navbar.jsx"] --> App
```

**Diagram sources**
- [index.html:12-16](file://index.html#L12-L16)
- [src/main.jsx:7-12](file://src/main.jsx#L7-L12)
- [src/App.jsx:11-28](file://src/App.jsx#L11-L28)
- [src/components/Navbar.jsx:29-118](file://src/components/Navbar.jsx#L29-L118)

**Section sources**
- [index.html:12-16](file://index.html#L12-L16)
- [src/main.jsx:7-12](file://src/main.jsx#L7-L12)
- [src/App.jsx:11-28](file://src/App.jsx#L11-L28)

## Core Components
- HashRouter: Installed at the root to enable hash-based URLs for GitHub Pages and static hosting.
- App: Declares all routes and renders the Navbar and main content area.
- Navbar: Provides primary navigation links, desktop and mobile search, and mobile menu toggle.
- Page components: Home, Movies, Series, Categories, Search, Watch, and a 404 fallback.

Key routing highlights:
- Hash-based URLs: Enables deep linking and refresh without server configuration.
- Static routes: "/", "/movies", "/series", "/categories", "/search".
- Dynamic route: "/watch/:link" for content detail pages.
- Fallback route: "*" for 404 handling.

**Section sources**
- [src/main.jsx:3](file://src/main.jsx#L3)
- [src/App.jsx:16-24](file://src/App.jsx#L16-L24)
- [src/App.jsx:30-39](file://src/App.jsx#L30-L39)

## Architecture Overview
The routing architecture uses React Router v6 with HashRouter. The App component organizes routes under a single Routes container. The Navbar integrates with react-router-dom to provide navigation and search-driven navigation.

```mermaid
graph TB
subgraph "Browser"
HR["HashRouter"]
Routes["Routes"]
LinkComp["Link"]
NavigateHook["useNavigate()"]
end
subgraph "App Shell"
AppComp["App.jsx"]
NavBar["Navbar.jsx"]
end
subgraph "Pages"
HomeP["Home.jsx"]
MoviesP["Movies.jsx"]
SeriesP["Series.jsx"]
CategoriesP["Categories.jsx"]
SearchP["Search.jsx"]
WatchP["Watch.jsx"]
end
HR --> AppComp
AppComp --> NavBar
AppComp --> Routes
Routes --> HomeP
Routes --> MoviesP
Routes --> SeriesP
Routes --> CategoriesP
Routes --> SearchP
Routes --> WatchP
Routes --> NotFound["404"]
NavBar --> LinkComp
NavBar --> NavigateHook
```

**Diagram sources**
- [src/main.jsx:9](file://src/main.jsx#L9)
- [src/App.jsx:16-24](file://src/App.jsx#L16-L24)
- [src/components/Navbar.jsx:10](file://src/components/Navbar.jsx#L10)
- [src/components/Navbar.jsx:40-46](file://src/components/Navbar.jsx#L40-L46)

## Detailed Component Analysis

### HashRouter Configuration
- Installed in the root entry point to enable hash-based routing.
- Benefits: Works out-of-the-box with static hosts; supports deep linking and refresh.
- Impacts: URLs include a hash (e.g., #/movies); no server-side rewrite required.

**Section sources**
- [src/main.jsx:9](file://src/main.jsx#L9)
- [index.html:2](file://index.html#L2)

### Route Definitions and Navigation Patterns
- Static routes:
  - "/" -> Home
  - "/movies" -> Movies
  - "/series" -> Series
  - "/categories" -> Categories
  - "/search" -> Search
- Dynamic route:
  - "/watch/:link" -> Watch (details page)
- Fallback:
  - "*" -> NotFound component

Navigation patterns:
- Declarative navigation via Link for internal navigation.
- Programmatic navigation via useNavigate for search submission and mobile actions.

**Section sources**
- [src/App.jsx:16-24](file://src/App.jsx#L16-L24)
- [src/components/Navbar.jsx:40-46](file://src/components/Navbar.jsx#L40-L46)
- [src/components/Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)

### Programmatic Navigation
- Navbar uses useNavigate to redirect to the search route with a query parameter.
- The search form submits to a handler that builds a URL with a query string and navigates programmatically.
- This ensures consistent navigation and preserves the URL in the browser’s address bar.

```mermaid
sequenceDiagram
participant U as "User"
participant N as "Navbar.jsx"
participant R as "react-router-dom"
participant S as "Search.jsx"
U->>N : Submit search form
N->>N : Build "/search?q=..." URL
N->>R : useNavigate("/search?q=...")
R-->>S : Render Search page with query params
S->>S : useSearchParams() reads "q"
```

**Diagram sources**
- [src/components/Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [src/pages/Search.jsx:9-23](file://src/pages/Search.jsx#L9-L23)

**Section sources**
- [src/components/Navbar.jsx:12-20](file://src/components/Navbar.jsx#L12-L20)
- [src/pages/Search.jsx:9-23](file://src/pages/Search.jsx#L9-L23)

### Route Parameters Handling and Dynamic Routing
- Dynamic route: "/watch/:link" captures a content identifier.
- Watch page uses useParams to extract the link parameter, decodes it, and fetches details from the API.
- The API service extracts JSON from mixed responses and returns structured data for rendering.

```mermaid
sequenceDiagram
participant U as "User"
participant L as "Link to /watch/ : link"
participant R as "react-router-dom"
participant W as "Watch.jsx"
participant A as "api.js"
U->>L : Click watch link
L->>R : Navigate to "/watch/ : link"
R-->>W : Render Watch with params
W->>W : useParams().link
W->>A : getContentDetails(decodedLink)
A-->>W : Parsed content data
W-->>U : Render video player and download links
```

**Diagram sources**
- [src/App.jsx:22](file://src/App.jsx#L22)
- [src/pages/Watch.jsx:38-64](file://src/pages/Watch.jsx#L38-L64)
- [src/services/api.js:162-181](file://src/services/api.js#L162-L181)

**Section sources**
- [src/App.jsx:22](file://src/App.jsx#L22)
- [src/pages/Watch.jsx:38-64](file://src/pages/Watch.jsx#L38-L64)
- [src/services/api.js:162-181](file://src/services/api.js#L162-L181)

### Navigation Component Implementation
- Navbar provides:
  - Desktop navigation links with icons and labels.
  - Search form with controlled input and submit handler.
  - Mobile-friendly search toggle and menu toggle.
  - Conditional rendering for mobile search and menu overlays.
- Uses Lucide icons for visual cues and responsive breakpoints for layout adaptation.

```mermaid
flowchart TD
Start(["Navbar render"]) --> CheckMenu["isMenuOpen?"]
CheckMenu --> |Yes| ShowMobileMenu["Render mobile menu links"]
CheckMenu --> |No| CheckSearch["isSearchOpen?"]
CheckSearch --> |Yes| ShowMobileSearch["Render mobile search form"]
CheckSearch --> |No| DesktopNav["Render desktop links + search"]
DesktopNav --> OnSubmit["onSubmit(handleSearch)"]
OnSubmit --> Navigate["useNavigate('/search?q=...')"]
ShowMobileMenu --> CloseMenu["onClick: setIsMenuOpen(false)"]
ShowMobileSearch --> SubmitSearch["onSubmit(handleSearch)"]
```

**Diagram sources**
- [src/components/Navbar.jsx:29-118](file://src/components/Navbar.jsx#L29-L118)

**Section sources**
- [src/components/Navbar.jsx:29-118](file://src/components/Navbar.jsx#L29-L118)
- [src/components/Navbar.css:180-221](file://src/components/Navbar.css#L180-L221)

### Active Link States and Visual Feedback
- Active states are not explicitly implemented in the current Navbar.
- Recommendations:
  - Use a Link variant with an active class or integrate a library like react-router-dom’s useLocation to conditionally apply active styles.
  - Apply hover and focus states via CSS for accessibility.

[No sources needed since this section provides general guidance]

### Responsive Navigation Patterns
- Desktop:
  - Fixed navbar with gradient backdrop and search input.
  - Hover effects on links and inputs.
- Mobile:
  - Toggles for search and menu overlays.
  - Responsive breakpoint hides desktop elements and shows mobile equivalents.

**Section sources**
- [src/components/Navbar.css:180-221](file://src/components/Navbar.css#L180-L221)

### Browser History Management and Deep Linking
- HashRouter enables deep linking without server configuration.
- Users can bookmark or share URLs like #/watch/encoded-link or #/search?q=query.
- Refreshing the page maintains the current route thanks to hash-based routing.

**Section sources**
- [src/main.jsx:9](file://src/main.jsx#L9)
- [src/App.jsx:22](file://src/App.jsx#L22)
- [src/pages/Search.jsx:9-23](file://src/pages/Search.jsx#L9-L23)

### SEO Considerations for SPA Routing
- Current implementation uses hash routing, which does not change the server path and is not ideal for SEO crawlers.
- Recommendations:
  - Switch to BrowserRouter with server-side fallback (SPA fallback to index.html).
  - Add meta tags and Open Graph properties in index.html.
  - Implement a server route that serves index.html for all routes to support client-side routing.
  - Use react-helmet or similar for dynamic meta tags.

[No sources needed since this section provides general guidance]

## Dependency Analysis
The routing system depends on react-router-dom for declarative and programmatic navigation, and on the API service for dynamic content resolution.

```mermaid
graph LR
RR["react-router-dom"] --> App["App.jsx"]
RR --> Navbar["Navbar.jsx"]
RR --> Search["Search.jsx"]
RR --> Watch["Watch.jsx"]
Navbar --> Search
Watch --> API["api.js"]
Movies["Movies.jsx"] --> API
Series["Series.jsx"] --> API
Home["Home.jsx"] --> API
```

**Diagram sources**
- [src/App.jsx:1-8](file://src/App.jsx#L1-L8)
- [src/components/Navbar.jsx:2](file://src/components/Navbar.jsx#L2)
- [src/pages/Search.jsx:2](file://src/pages/Search.jsx#L2)
- [src/pages/Watch.jsx:1](file://src/pages/Watch.jsx#L1)
- [src/services/api.js:1](file://src/services/api.js#L1)

**Section sources**
- [package.json:14](file://package.json#L14)
- [src/App.jsx:1-8](file://src/App.jsx#L1-L8)
- [src/components/Navbar.jsx:2](file://src/components/Navbar.jsx#L2)
- [src/pages/Search.jsx:2](file://src/pages/Search.jsx#L2)
- [src/pages/Watch.jsx:1](file://src/pages/Watch.jsx#L1)
- [src/services/api.js:1](file://src/services/api.js#L1)

## Performance Considerations
- Route lazy loading: Consider code-splitting routes for large pages (e.g., Movies, Series) to reduce initial bundle size.
- Efficient re-renders: Use memoization for heavy components and avoid unnecessary prop drilling.
- API caching: Implement caching strategies in the API service to reduce repeated network requests.

[No sources needed since this section provides general guidance]

## Troubleshooting Guide
Common issues and resolutions:
- 404 Not Found:
  - Occurs when navigating to undefined routes. The fallback route renders a simple 404 component.
- Hash URLs not working:
  - Ensure HashRouter is rendered at the root and that the app is served from a static host.
- Search not updating URL:
  - Verify useSearchParams is used in Search and that setSearchParams is called with the correct query key.
- Dynamic route parameter decoding:
  - Confirm Watch uses useParams and decodes the link parameter before calling the API.

**Section sources**
- [src/App.jsx:30-39](file://src/App.jsx#L30-L39)
- [src/main.jsx:9](file://src/main.jsx#L9)
- [src/pages/Search.jsx:9-23](file://src/pages/Search.jsx#L9-L23)
- [src/pages/Watch.jsx:38-64](file://src/pages/Watch.jsx#L38-L64)

## Conclusion
MovieStream’s routing and navigation rely on a clean, hash-based React Router setup with clear static and dynamic routes. The Navbar integrates seamlessly with react-router-dom for both declarative and programmatic navigation. While the current implementation prioritizes simplicity and static hosting compatibility, adopting server-side fallback and adding SEO metadata would improve long-term maintainability and discoverability.