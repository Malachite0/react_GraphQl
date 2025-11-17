# React GraphQL Repo Explorer

A React application powered by the GitHub GraphQL API that lets you search, filter, and page through repositories for a specific user. The UI is styled with Bootstrap and provides quick insights such as license info and subscription state for each repository returned by GitHub.

## Features

- GitHub GraphQL search with cursor-based pagination
- Live filtering by keyword and page size
- Repository cards with license and subscription badges
- Built with Create React App, Bootstrap 5, and Sass

## Prerequisites

- [Node.js](https://nodejs.org/) 18+ (recommended) and npm
- A GitHub personal access token (classic) with the `repo` scope to access the GraphQL API

## Getting Started

1. **Clone and install**
   ```bash
   git clone <repo-url>
   cd reactgraphql
   npm install
   ```
2. **Create your environment file**
   ```bash
   cp env.example .env
   ```
   - Edit `.env` and add your GitHub token and username (see Environment Variables below).
3. **Start the development server**
   ```bash
   npm start
   ```
   The app runs on [http://localhost:3000](http://localhost:3000) with hot reloading.

## Environment Variables

| Variable | Description |
| --- | --- |
| `REACT_APP_GITHUB_TOKEN` | GitHub personal access token used for GraphQL requests. Never commit this value. |
| `REACT_APP_GITHUB_USERNAME` | Default GitHub username used to scope repository searches. |

Your `.env` file is ignored by Git and safe to keep locally. The repo includes `env.example` as a template so collaborators can create their own `.env` file.

## Available Scripts

- `npm start` – run the app in development mode with hot reload
- `npm run build` – create a production build in the `build` folder
- `npm test` – start the interactive test runner

## Project Structure

```
src/
├── App.js           # main UI + data fetching
├── Query.js         # GraphQL query builder
├── RepoInfo.js      # repo list item component
├── NavButtons.js    # pagination controls
├── SeachBox.js      # search + filter inputs
├── custom.scss      # Bootstrap overrides
└── config.js        # GitHub API configuration (uses environment variables)
```
