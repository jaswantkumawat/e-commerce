# E-Commerce Project

A modern e-commerce web application built with React, TypeScript, and Vite.

## Features
- Product listing and details
- Shopping cart functionality
- Responsive design for mobile and desktop
- Filtering and searching products
- Skeleton loaders for improved UX

## Project Structure
```
public/           # Static assets
src/
  assets/        # Images and icons
  components/    # Reusable UI components
  context/       # React context (e.g., CartContext)
  layout/        # Layout components
  pages/         # Main pages (Cart, ProductDetails, ProductListing)
  routes/        # App routing
  types/         # TypeScript types
  constants/     # API routes and constants
  index.css      # Global styles
  main.tsx       # App entry point
```

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Run the development server:**
   ```bash
   npm run dev
   ```

3. **Build for production:**
  ```bash
  npm run build
  ```

## Notes
- No testing tools (like Cypress or Playwright) have been used yet, as I have not integrated them in previous projects. However, I am open to adding E2E testing with the help of available tools in the market.
- The provided API was not used because it does not support multiple filters and sorting of products. Instead, the Platzi Fake Store API was used for better flexibility.

## Future Improvements
- Add E2E testing using Cypress or Playwright
- Implement infinite scrolling for product listing
- Add list virtualization for performance optimization
- Add product sorting (price, popularity, rating)
- Implement authentication and user accounts
- Add wishlist functionality
  
## Tech Stack
- React
- TypeScript
- Vite
-Tailwind CSS

## License
MIT
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```

You can also install [eslint-plugin-react-x](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://github.com/Rel1cx/eslint-react/tree/main/packages/plugins/eslint-plugin-react-dom) for React-specific lint rules:

```js
// eslint.config.js
import reactX from 'eslint-plugin-react-x'
import reactDom from 'eslint-plugin-react-dom'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...
      // Enable lint rules for React
      reactX.configs['recommended-typescript'],
      // Enable lint rules for React DOM
      reactDom.configs.recommended,
    ],
    languageOptions: {
      parserOptions: {
        project: ['./tsconfig.node.json', './tsconfig.app.json'],
        tsconfigRootDir: import.meta.dirname,
      },
      // other options...
    },
  },
])
```
