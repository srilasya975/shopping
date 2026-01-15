# Project Structure

This project follows a clean, scalable folder structure designed for modern React applications.

## Directory Overview

### `src/components/`
Contains reusable UI components and feature-specific components.
- **Why**: Keeps UI logic separate from page logic.
- **Example**: `Button.jsx`, `Navbar.jsx`, `ProductCard.jsx`.

### `src/pages/`
Contains top-level page components (views) that map to routes.
- **Why**: clear separation of views.
- **Example**: `Home.jsx`, `Shop.jsx`, `Cart.jsx`.

### `src/context/`
Contains React Context definitions for global state management.
- **Why**: Centralized state management (e.g., Cart, User, Theme).
- **Example**: `CartContext.jsx`.

### `src/data/`
Contains static data, constants, or mock data.
- **Why**: Decouples data from components, making it easier to manage and mock.
- **Example**: `products.js`, `constants.js`.

### `src/routes/`
Contains routing configuration.
- **Why**: Centralizes route definitions, making it easier to manage large apps.
- **Example**: `AppRoutes.jsx`.

### `src/hooks/`
Contains custom React hooks.
- **Why**: Reusable logic extraction.
- **Example**: `useCart.js`, `useFetch.js`.

### `src/assets/`
Contains static assets like images, fonts, and global styles.

### `src/main.jsx`
The entry point of the application.
