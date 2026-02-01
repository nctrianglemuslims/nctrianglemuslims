# Setup Guide

# Backend

```bash
cd api
npm init -y

npm install express@^4.18.2 cors@^2.8.5 dotenv@^16.3.1 pg@^8.11.3

npm install --save-dev tsx@^4.6.2 jest@^29.6.4

npm install express-request-logger winston
```

## Frontend:

```bash
cd ../app
npm create vite@latest . -- --template react
```

Here are the npm install commands for only the essential packages:

## Core Essentials

```bash
npm install react react-dom react-router-dom
```

## Styling

```bash
npm install tailwindcss @tailwindcss/vite clsx tailwind-merge leaflet react-leaflet @radix-ui/react-avatar framer-motion react-icons  papaparse embla-carousel-autoplay embla-carousel-react @radix-ui/react-tooltip @radix-ui/react-toggle class-variance-authority @radix-ui/react-accordion @radix-ui/react-alert-dialog @radix-ui/react-aspect-ratio @radix-ui/react-checkbox @radix-ui/react-collapsible @radix-ui/react-context-menu @radix-ui/react-dialog @radix-ui/react-dropdown-menu @radix-ui/react-hover-card @radix-ui/react-label @radix-ui/react-menubar @radix-ui/react-navigation-menu @radix-ui/react-popover @radix-ui/react-progress @radix-ui/react-radio-group @radix-ui/react-scroll-area @radix-ui/react-select @radix-ui/react-separator @radix-ui/react-slider @radix-ui/react-switch @radix-ui/react-tabs @radix-ui/react-toggle-group react-day-picker@latest cmdk ag-grid-community ag-grid-react vaul
```

## Dependencies

```bash
npm install -D @vitejs/plugin-react vite typescript @types/react @types/react-dom @types/node @eslint/js typescript-eslint eslint-plugin-react-hooks eslint-plugin-react-refresh prettier eslint-config-prettier prettier-plugin-tailwindcss @types/papaparse @types/leaflet

```

---

## If You Want Forms + Icons + Notifications

```bash
npm install react-hook-form @hookform/resolvers zod lucide-react sonner
```

## If You Want State Management

```bash
npm install zustand
```

## If You Want Dark Mode

```bash
npm install next-themes
```

---

**Start with just the essentials, then add packages as you actually need them!** This keeps your project lean and build times fast.
