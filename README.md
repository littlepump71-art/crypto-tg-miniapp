# Modern Web App

A complete, production-ready web application built with React, TypeScript, Node.js, and webpack.

## Table of Contents

- [Project Structure](#project-structure)
- [Installation](#installation)
- [Getting Started](#getting-started)
- [Available Scripts](#available-scripts)
- [Project Architecture](#project-architecture)
- [Development](#development)
- [Testing](#testing)
- [Building](#building)
- [Deployment](#deployment)
- [Contributing](#contributing)
- [License](#license)

## Project Structure

```
project_root/
├── src/
│   ├── client/              # Client-side entry point
│   ├── server/              # Server-side entry point (Express)
│   ├── components/          # Reusable React components
│   ├── pages/               # Page components
│   ├── services/            # API services and utilities
│   ├── utilities/           # Helper functions
│   ├── styles/              # CSS stylesheets
│   │   ├── components/      # Component-specific styles
│   │   ├── pages/           # Page-specific styles
│   │   └── global.css       # Global styles
│   ├── types/               # TypeScript type definitions
│   └── App.tsx              # Root application component
├── public/                  # Static assets
│   ├── index.html           # HTML template
│   └── assets/              # Images, fonts, etc.
├── config/                  # Configuration files
├── dist/                    # Compiled output (generated)
├── package.json             # Project dependencies and scripts
├── tsconfig.json            # TypeScript configuration
├── webpack.config.js        # Webpack configuration
├── .babelrc.js              # Babel configuration
├── .eslintrc.json           # ESLint configuration
├── .prettierrc.json         # Prettier configuration
├── jest.config.js           # Jest testing configuration
├── .env.example             # Example environment variables
└── README.md                # This file
```

## Installation

### Prerequisites

- Node.js (v16 or higher)
- npm or yarn

### Setup

1. Clone the repository or navigate to the project directory:

```bash
cd project-directory
```

2. Install dependencies:

```bash
npm install
```

3. Create a `.env.local` file based on `.env.example`:

```bash
cp .env.example .env.local
```

## Getting Started

### Development Mode

Start the development server with hot reloading:

```bash
npm run dev
```

This will:
- Start webpack dev server on `http://localhost:3000`
- Enable hot module replacement (HMR)
- Proxy API requests to `http://localhost:5000`

### Production Build

Build the application for production:

```bash
npm run build
```

### Start Production Server

```bash
npm start
```

## Available Scripts

### `npm run dev`
Starts the webpack dev server with hot reloading for development.

### `npm run build`
Builds the application for production. Output is in the `dist/` directory.

### `npm start`
Starts the production server using the built files.

### `npm run lint`
Runs ESLint to check code quality.

### `npm run format`
Formats code using Prettier.

### `npm test`
Runs Jest tests.

### `npm run type-check`
Checks TypeScript types without emitting files.

## Project Architecture

### Frontend (React)

- **Components**: Reusable UI components (`Button`, `Header`, `Footer`, etc.)
- **Pages**: Page-level components (`HomePage`, etc.)
- **Services**: API communication and external service integrations
- **Utilities**: Helper functions for common operations
- **Styles**: CSS files organized by scope

### Backend (Express)

- **Server**: Express.js server for API endpoints
- **Routes**: API endpoints for data fetching and manipulation
- **Middleware**: Custom middleware for request processing

### Tooling

- **Webpack**: Module bundler and build tool
- **Babel**: JavaScript transpiler for ES6+ support
- **TypeScript**: Type-safe JavaScript
- **ESLint**: Code linting
- **Prettier**: Code formatting
- **Jest**: Unit testing framework

## Development

### Component Development

Create new components in the `src/components/` directory:

```typescript
import React from 'react';
import './style.css';

interface MyComponentProps {
  // Define props
}

const MyComponent: React.FC<MyComponentProps> = (props) => {
  return (
    // JSX
  );
};

export default MyComponent;
```

### Adding Utilities

Add helper functions in `src/utilities/`:

```typescript
export const myHelper = (param: string): string => {
  return param.toUpperCase();
};
```

### API Integration

Use the API service in `src/services/api.ts`:

```typescript
import apiService from '@services/api';

const data = await apiService.get('/endpoint');
```

## Testing

### Running Tests

```bash
npm test
```

### Writing Tests

Create test files in `__tests__` folders or with `.test.tsx` extension:

```typescript
import { render, screen } from '@testing-library/react';
import MyComponent from '../MyComponent';

describe('MyComponent', () => {
  it('should render', () => {
    render(<MyComponent />);
    expect(screen.getByText('Expected Text')).toBeInTheDocument();
  });
});
```

## Building

### Development Build

```bash
npm run build -- --mode development
```

### Production Build

```bash
npm run build
```

Optimizations applied in production:
- Minification
- Code splitting
- Tree shaking
- Source maps (for debugging)

## Deployment

### Static Hosting (Vercel, Netlify)

1. Run `npm run build`
2. Deploy the `dist/` directory

### Docker Deployment

Create a `Dockerfile`:

```dockerfile
FROM node:18-alpine
WORKDIR /app
COPY package*.json ./
RUN npm ci
COPY . .
RUN npm run build
EXPOSE 5000
CMD ["npm", "start"]
```

Build and run:

```bash
docker build -t modern-web-app .
docker run -p 5000:5000 modern-web-app
```

## Environment Variables

Create a `.env.local` file with the following variables:

```
NODE_ENV=development
PORT=5000
HOST=localhost
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_ENV=development
```

See `.env.example` for all available options.

## Code Style

### ESLint

Run linting:

```bash
npm run lint
```

### Prettier

Format code:

```bash
npm run format
```

## Performance Optimization

- Code splitting with webpack
- Lazy loading for routes
- Image optimization
- Caching strategies
- Production builds with minification

## Troubleshooting

### Port Already in Use

If port 3000 or 5000 is already in use:

```bash
# Windows
netstat -ano | findstr :3000

# macOS/Linux
lsof -i :3000
```

### Module Not Found

Ensure all imports have correct paths and the module exists.

### Build Errors

1. Clear node_modules: `rm -rf node_modules && npm install`
2. Clear webpack cache: `rm -rf dist`
3. Check TypeScript errors: `npm run type-check`

## Contributing

1. Create a feature branch
2. Make your changes
3. Run tests: `npm test`
4. Run linting: `npm run lint`
5. Format code: `npm run format`
6. Submit a pull request

## License

MIT

---

**Created with ❤️ for modern web development**
