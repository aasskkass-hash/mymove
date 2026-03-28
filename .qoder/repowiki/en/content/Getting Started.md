# Getting Started

<cite>
**Referenced Files in This Document**
- [package.json](file://package.json)
- [vite.config.js](file://vite.config.js)
- [index.html](file://index.html)
- [src/main.jsx](file://src/main.jsx)
- [src/App.jsx](file://src/App.jsx)
- [src/services/api.js](file://src/services/api.js)
- [src/pages/Home.jsx](file://src/pages/Home.jsx)
- [src/pages/Search.jsx](file://src/pages/Search.jsx)
- [src/pages/Watch.jsx](file://src/pages/Watch.jsx)
- [src/components/Navbar.jsx](file://src/components/Navbar.jsx)
- [src/components/Hero.jsx](file://src/components/Hero.jsx)
- [src/components/MovieGrid.jsx](file://src/components/MovieGrid.jsx)
</cite>

## Table of Contents
1. [Introduction](#introduction)
2. [Prerequisites](#prerequisites)
3. [Installation](#installation)
4. [Development Server with Vite](#development-server-with-vite)
5. [Project Structure](#project-structure)
6. [Key Configuration Files](#key-configuration-files)
7. [Essential Commands](#essential-commands)
8. [Basic Usage Examples](#basic-usage-examples)
9. [Verification Steps](#verification-steps)
10. [Troubleshooting Guide](#troubleshooting-guide)
11. [Conclusion](#conclusion)

## Introduction
MovieStream is a React-based streaming application that allows users to browse, search, and watch movies and series. It integrates with an external API to fetch content and supports a responsive interface with navigation, hero sections, and dynamic routing.

## Prerequisites
- Node.js: Ensure you have a compatible version installed. The project uses modern JavaScript features and requires a recent LTS version of Node.js.
- npm: The project uses npm scripts and dependencies managed via npm. Make sure npm is available after installing Node.js.

These requirements are inferred from the project’s configuration and dependencies.

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)

## Installation
Follow these steps to install and prepare the project locally:

1. Install dependencies
   - Run the package manager install command to download all required packages defined in the project configuration.
   - Command: npm install

2. Verify installation
   - After installation completes, confirm that node_modules is present and dependencies match those declared in the configuration.

Notes:
- The project uses npm scripts for development, build, and preview tasks.
- Dependencies include React, React DOM, React Router, Axios, React Player, and Lucide React.

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)

## Development Server with Vite
The project uses Vite as the development server and build tool. Vite is configured to serve the app locally with hot module replacement during development.

Steps:
1. Start the development server
   - Use the dev script to launch the local development server.
   - Command: npm run dev

2. Access the application
   - Open the URL shown in the terminal (default host and port are configured).
   - The app will reload automatically when you modify source files.

3. Configure ports and hosts (optional)
   - The Vite configuration sets host and port values for both development and preview modes.
   - Adjustments can be made in the Vite configuration file if needed.

**Section sources**
- [package.json:6-10](file://package.json#L6-L10)
- [vite.config.js:4-17](file://vite.config.js#L4-L17)

## Project Structure
The project follows a conventional React application layout with feature-based organization:

- Root-level configuration files:
  - package.json: Defines scripts, dependencies, and metadata.
  - vite.config.js: Configures Vite behavior, plugins, and server settings.
  - index.html: Entry HTML file with meta tags and the root div for React.

- Source code under src/:
  - main.jsx: Initializes React, wraps the app in a router, and mounts the root.
  - App.jsx: Declares routes and renders the navbar and page components.
  - pages/: Contains page components for Home, Movies, Series, Categories, Search, and Watch.
  - components/: Reusable UI components such as Navbar, Hero, and MovieGrid.
  - services/: API client module for interacting with the external content service.
  - Styles: CSS files associated with components and pages.

```mermaid
graph TB
A["index.html<br/>Entry HTML"] --> B["src/main.jsx<br/>React root"]
B --> C["src/App.jsx<br/>Routing and layout"]
C --> D["src/pages/Home.jsx<br/>Home page"]
C --> E["src/pages/Search.jsx<br/>Search page"]
C --> F["src/pages/Watch.jsx<br/>Watch page"]
C --> G["src/components/Navbar.jsx<br/>Navigation"]
D --> H["src/components/Hero.jsx<br/>Hero section"]
D --> I["src/components/MovieGrid.jsx<br/>Movie grid"]
J["src/services/api.js<br/>API client"] -.-> D
J -.-> E
J -.-> F
```

**Diagram sources**
- [index.html:1-17](file://index.html#L1-L17)
- [src/main.jsx:1-13](file://src/main.jsx#L1-L13)
- [src/App.jsx:1-42](file://src/App.jsx#L1-L42)
- [src/pages/Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/components/Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)
- [src/components/Hero.jsx:1-97](file://src/components/Hero.jsx#L1-L97)
- [src/components/MovieGrid.jsx:1-58](file://src/components/MovieGrid.jsx#L1-L58)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

**Section sources**
- [index.html:1-17](file://index.html#L1-L17)
- [src/main.jsx:1-13](file://src/main.jsx#L1-L13)
- [src/App.jsx:1-42](file://src/App.jsx#L1-L42)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

## Key Configuration Files
- package.json
  - Scripts: Provides commands for development, building, and previewing the app.
  - Dependencies: Lists runtime dependencies such as React, React Router, Axios, and others.
  - Dev Dependencies: Includes Vite and React plugin for development.

- vite.config.js
  - Plugin: Enables React Fast Refresh and JSX transforms.
  - Server: Configures host, port, and allowed hosts for development.
  - Preview: Configures host, port, and allowed hosts for preview mode.

- index.html
  - Sets up the document metadata, preconnects fonts, and mounts the React root div.
  - Loads the main application entry script.

**Section sources**
- [package.json:1-26](file://package.json#L1-L26)
- [vite.config.js:1-17](file://vite.config.js#L1-L17)
- [index.html:1-17](file://index.html#L1-L17)

## Essential Commands
- Development
  - Start the local development server with hot reloading.
  - Command: npm run dev

- Build
  - Compile the app for production deployment.
  - Command: npm run build

- Preview
  - Serve the built assets locally to test production builds.
  - Command: npm run preview

Notes:
- These commands are defined in the project’s scripts section and align with Vite’s standard workflow.

**Section sources**
- [package.json:6-10](file://package.json#L6-L10)

## Basic Usage Examples
- View the home page
  - Navigate to the root route to see featured content and categorized sections.
  - The Home page fetches data asynchronously and renders a hero and grids of movies/series.

- Search for content
  - Use the search form on the Search page to filter movies and series by query.
  - The page handles pagination and displays results dynamically.

- Watch a movie or series
  - From the Watch page, select a content link to view details and playback options.
  - The page extracts structured data from the API response and filters supported servers.

- Navigation
  - Use the Navbar to switch between Home, Movies, Series, Categories, and Search.

**Section sources**
- [src/pages/Home.jsx:1-82](file://src/pages/Home.jsx#L1-L82)
- [src/pages/Search.jsx:1-138](file://src/pages/Search.jsx#L1-L138)
- [src/pages/Watch.jsx:1-196](file://src/pages/Watch.jsx#L1-L196)
- [src/components/Navbar.jsx:1-122](file://src/components/Navbar.jsx#L1-L122)

## Verification Steps
To ensure the project is properly installed and running:

1. Confirm dependencies are installed
   - Check that node_modules exists and contains the expected packages.

2. Start the development server
   - Run the dev script and open the displayed URL in a browser.
   - Verify that the app loads without errors and navigation works.

3. Test API connectivity
   - The API client is configured to use a real endpoint and optional proxy.
   - If encountering CORS issues, review the API configuration and consider enabling the proxy setting.

4. Build and preview
   - Run the build script to generate production assets.
   - Use the preview script to serve the built assets locally and confirm functionality.

5. Check routing
   - Navigate to various routes (e.g., Home, Search, Watch) to verify routing and rendering.

**Section sources**
- [package.json:6-10](file://package.json#L6-L10)
- [src/services/api.js:1-207](file://src/services/api.js#L1-L207)

## Troubleshooting Guide
Common setup and runtime issues:

- Node.js and npm not found
  - Ensure Node.js and npm are installed and accessible in your PATH.
  - Reinstall Node.js if commands fail.

- Port conflicts
  - The development server runs on a specific host and port. If the port is in use, change the port in the Vite configuration.

- CORS errors when fetching content
  - The API client includes a proxy configuration comment and a toggle flag.
  - Follow the guidance in the API module to enable the proxy or run the backend server as indicated.

- Fonts not loading
  - The HTML file preconnects to Google Fonts. If fonts do not appear, check network access and the font URLs.

- Build fails
  - Review the build script and ensure all dependencies are installed.
  - Clean node_modules and reinstall if necessary.

- Preview server issues
  - Confirm the preview script is available and adjust the preview host/port in the Vite configuration if needed.

**Section sources**
- [vite.config.js:7-16](file://vite.config.js#L7-L16)
- [src/services/api.js:3-10](file://src/services/api.js#L3-L10)
- [index.html:8-10](file://index.html#L8-L10)
- [package.json:6-10](file://package.json#L6-L10)

## Conclusion
You are now ready to develop and run MovieStream locally. Use the provided scripts to start the development server, explore the UI, and integrate with the content API. For production, build the app and preview the optimized assets. If you encounter issues, refer to the troubleshooting guide and verify your environment and configuration.