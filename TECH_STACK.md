# Technology Stack - Book Worm

This document lists the technologies, libraries and tools used in the Book Worm front-end project (package name: `front-end`).

## At a glance

| Area            | Technology                                   | Version (from `package.json`) |
| --------------- | -------------------------------------------- | ----------------------------- |
| UI library      | React                                        | ^19.2.8                       |
| Language        | TypeScript                                   | ~6.0.2                        |
| Build tool      | Vite                                         | ^8.2.0                        |
| Routing         | React Router DOM                             | ^7.18.2                       |
| Styling         | Tailwind CSS (with `@tailwindcss/vite`)      | ^4.3.3                        |
| Icons           | Lucide React                                 | ^1.33.0                       |
| Linting         | ESLint + typescript-eslint                   | ^10.8.0 / ^8.65.0             |

## Core

- **React 19** - component-based UI, built with function components and hooks (`useState`, `useMemo`, `useCallback`, `useContext`, `useNavigate`, `useParams`).
- **TypeScript** - all source files are `.ts` / `.tsx`. Shared domain types (`Book`, `Order`, `User`, `CartItem`, `Address`, etc.) live in `src/types/index.ts`.
- **Vite** - dev server with hot module replacement, and the production bundler. Configured in `vite.config.ts` with the React and Tailwind plugins.
- **`@vitejs/plugin-react`** - React support (Fast Refresh) for Vite.

## Routing

- **React Router DOM v7** - client-side routing with `BrowserRouter`, `Routes`, `Route`, `useParams`, `useNavigate` and `Navigate`.
- A custom `ProtectedRoute` component guards pages that need a signed-in member (Orders, Wishlist, Writers).

| Route                    | Page                              | Access          |
| ------------------------ | --------------------------------- | --------------- |
| `/`                      | Home                              | Public          |
| `/login`                 | Login / Register                  | Public          |
| `/catalogue/:categoryId` | Catalogue for a category          | Public          |
| `/book/:bookId`          | Book detail                       | Public          |
| `/cart`                  | Cart and checkout                 | Public (login required to pay) |
| `/orders`                | Order history                     | Members only    |
| `/wishlist`              | Wishlist                          | Members only    |
| `/writers`               | Authors list                      | Members only    |

## Styling and design

- **Tailwind CSS v4** - utility classes, loaded through the `@tailwindcss/vite` plugin and `@import "tailwindcss"` in `src/index.css`.
- **CSS custom properties (design tokens)** - every colour is a `--bw-*` variable defined in `src/index.css` (backgrounds, borders, text, accent, CTA, success, danger, shadows).
- **Dark and light themes** - switched with a `data-theme` attribute; the choice is saved in `localStorage` (`bw_theme`).
- **Custom classes** - `@layer utilities` (`text-primary`, `bg-surface`, `text-accent`, ...) and `@layer components` (`bw-input`, `bw-btn-primary`, `bw-btn-outline`, `bw-card`).
- **Lucide React** - icon set (cart, search, sparkles, gift, and so on).
- **Fonts** - system font stack (`-apple-system`, Inter, Segoe UI, system-ui).

## State management

No external state library is used. State is handled with the React Context API, one provider per concern, all wired up in `src/App.tsx`:

| Context           | File                               | Responsibility                                   |
| ----------------- | ---------------------------------- | ------------------------------------------------ |
| `ThemeContext`    | `src/context/ThemeContext.tsx`     | Dark / light theme, persisted in `localStorage`  |
| `AuthContext`     | `src/context/AuthContext.tsx`      | Current user, token, login / register / logout   |
| `CartContext`     | `src/context/CartContext.tsx`      | Cart items, quantities, item count, subtotal     |
| `WishlistContext` | `src/context/WishlistContext.tsx`  | Per-user wishlist, persisted in `localStorage`   |

## Data and persistence

- **No backend yet.** The app is front-end only.
- **Book catalogue** - static sample data in `src/data/books.ts` (categories, publishers, books, sample orders).
- **Authentication** - `src/services/authService.ts` simulates an API using `localStorage` (`bw_users`, `bw_token`, `bw_current_user`) with artificial network delay. The file documents how to swap each function for a real HTTP call without changing the rest of the app.
- **Browser storage** - `localStorage` holds the theme, user accounts, session and wishlist; `sessionStorage` holds the guest-browsing flag. The cart is kept in memory only.

## Tooling

- **ESLint 10** with `@eslint/js`, `typescript-eslint`, `eslint-plugin-react-hooks` and `eslint-plugin-react-refresh` (see `eslint.config.js`).
- **TypeScript project references** - `tsconfig.json`, `tsconfig.app.json`, `tsconfig.node.json`.
- **Type packages** - `@types/react`, `@types/react-dom`, `@types/node`.

## npm scripts

| Command           | What it does                                  |
| ----------------- | --------------------------------------------- |
| `npm run dev`     | Start the Vite dev server                     |
| `npm run build`   | Type-check (`tsc -b`) and build for production |
| `npm run preview` | Serve the production build locally            |
| `npm run lint`    | Run ESLint on the project                     |

## Project structure

```
book-worm/
├── index.html
├── vite.config.ts
├── tsconfig*.json
├── eslint.config.js
├── public/                  favicon and icons
└── src/
    ├── main.tsx             app entry point
    ├── App.tsx              providers and routes
    ├── index.css            Tailwind import + design tokens
    ├── components/          Navbar, Sidebar, BookCard, BookSection, FilterBar,
    │                        PaymentModal, RecommendedFromHistory, RelatedBooks, ...
    ├── context/             Theme, Auth, Cart, Wishlist providers
    ├── data/                books.ts (sample data)
    ├── pages/               Home, Catalogue, BookDetail, Cart, Login,
    │                        OrderHistory, Wishlist, Writers
    ├── services/            authService.ts
    └── types/               shared TypeScript types
```

## Notes

- `package.json` lists `@types/react-router-dom` and a `node` package as dependencies. React Router v7 ships its own types, and the `node` package is not used by the app code, so both could probably be removed.
- `src/App.css` contains leftover Vite starter styles that nothing imports.
