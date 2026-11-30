# Config-Driven Recursive Dropdown Navbar (React + Tailwind)

A responsive React navigation bar built from a nested configuration array using recursive components and React Router.

Live Demo: https://calm-naiad-5dc4a4.netlify.app

## Features

- Generates multi-level navigation menus from `src/data/configNavbarData.js`
- Recursive `MenuItem` component handles arbitrary nesting depth
- Desktop mode (`>= 1024px`): opens dropdowns on hover, click, and keyboard (`Enter`, `Space`, `ArrowDown`, `ArrowRight`, `Escape`), with automatic edge flipping for right-side submenus
- Mobile mode (`< 1024px`): renders the same config as a slide-in drawer with nested accordions
- Highlights the active route and keeps parent menu triggers marked active via `useIsActiveTree`
- Optional badge pills per item (e.g. `New`, `Hot`, `Popular`)
- Automatically closes open dropdowns and mobile drawers on route change

## Tech Stack

- React + Vite
- Tailwind CSS v4 (`@tailwindcss/vite`)
- React Router (`react-router-dom`)
- Lucide Icons (`lucide-react`)
- DM Sans (Google Fonts)

## Local Setup

```bash
git clone https://github.com/dharmaychauhan-gif/msg-react-config-navbar.git
cd msg-react-config-navbar
npm install
npm run dev
```

## Usage

Copy `src/components/`, `src/hooks/`, and `src/data/configNavbarData.js` into your project, then render `<ConfigNavbar />` inside a `<BrowserRouter>`:

```jsx
import ConfigNavbar from "./components/ConfigNavbar";
import { navItems } from "./data/configNavbarData";

function App() {
  return <ConfigNavbar items={navItems} />;
}
```

## FAQ

**How deep can the menu be nested?**
There is no depth limit. `MenuItem` (desktop) and `MobileMenuItem` (mobile) call themselves recursively for each item's `children` array.

**How does a parent item know a child route is active?**
`useIsActiveTree` walks through the item and all nested `children` using `matchPath` against the current `pathname`.

**How do I add a badge to an item?**
Add `badge: "New"` to any object in `src/data/configNavbarData.js`.
