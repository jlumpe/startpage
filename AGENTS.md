# AGENTS.md


## Project Overview

Browser extension for personal "start page" / productivity dashboard. May be extended with other features.
Built with React 19, TypeScript, Vite, and Tailwind CSS 4. Supports both Chrome and Firefox with Manifest V3.

Created from a template, the template's original README is `docs/template-readme.md`.


## Documentation

`docs/` contains developer documentation in Markdown files. This is not a public project, these are for the author (as well as LLM agents). Ask to update these if needed to document major features or design decisions, and do so after confirmation from the user.


## Style guide

- Use tabs for indentation.


## Build Commands

### Development
```bash
npm run dev          # Chrome (default)
npm run dev:chrome   # Chrome explicitly
npm run dev:firefox  # Firefox explicitly
```
Dev mode uses nodemon to watch for file changes and rebuild automatically to `dist_chrome/` or `dist_firefox/`.

### Production Build
```bash
npm run build          # Chrome (default)
npm run build:chrome   # Chrome explicitly
npm run build:firefox  # Firefox explicitly
```

### Linting
```bash
npx eslint .
```


## Architecture

### Multi-Browser Build System

The project uses separate Vite configs for Chrome and Firefox:
- `vite.config.base.ts` - Shared configuration
- `vite.config.chrome.ts` - Chrome-specific (service worker background script)
- `vite.config.firefox.ts` - Firefox-specific (background scripts array)

Key difference: Chrome uses `background.service_worker` while Firefox uses `background.scripts` array.

### Manifest Management

- `manifest.json` - Base manifest for all builds
- `manifest.dev.json` - Dev-only overrides
- Manifest version is auto-injected from `package.json` in `vite.config.base.ts`

### Path Aliases

TypeScript path aliases configured in `tsconfig.json`:
- `@src/*` → `src/*`
- `@assets/*` → `src/assets/*`
- `@locales/*` → `src/locales/*`
- `@pages/*` → `src/pages/*`

### Extension Pages Structure

All extension pages live in `src/pages/`:
- `background/` - Background service worker/script
- `newtab/` - The start page (overrides `chrome_url_overrides.newtab` in the manifest); main feature of this project
- `options/` - Options page
- `popup/` - Extension popup

Each page typically has:
- `index.tsx` - Entry point
- `[PageName].tsx` - Main React component
- `index.html` - HTML shell (for non-script pages)

### Widget Framework

The start page is built on a custom widget framework in `src/grid/`, layered on top of [`react-grid-layout`](https://github.com/react-grid-layout/react-grid-layout). See `docs/newtab.md` for the full design notes (`BaseWidget`, `WidgetManager`, `WidgetGrid`, layout helpers, and how to define a widget).

### Custom Vite Plugins

Defined in `custom-vite-plugins.ts`:
- `stripDevIcons` - Removes `dev-icon-32.png` / `dev-icon-128.png` from prod builds
- `crxI18n` - Handles i18n locale files (disabled by default, set `localize: true` in `vite.config.base.ts`)

### Loading Extension for Testing

**Chrome:**
1. Navigate to `chrome://extensions`
2. Enable "Developer mode"
3. Click "Load unpacked"
4. Select `dist_chrome` folder

**Firefox:**
1. Navigate to `about:debugging#/runtime/this-firefox`
2. Click "Load Temporary Add-on"
3. Select any file in `dist_firefox` folder (e.g., `manifest.json`)


## Development Notes

- React 19 is configured with automatic JSX runtime (no need to import React)
- Tailwind CSS 4 is included as a dependency, but the `@tailwindcss/vite` plugin is currently commented out in `vite.config.base.ts`; styles are pulled in via `src/assets/styles/tailwind.css` imports
- Uses `@crxjs/vite-plugin` for Chrome extension development
- TypeScript strict mode enabled
- ESLint configured for React and TypeScript
