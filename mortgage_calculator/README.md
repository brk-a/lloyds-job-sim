## Mortgage Calculator Redesign: Sketches & Prototype

### Design Sketches (Text-Based Wireframes)
Using feedback-driven principles (simplicity, consistency, feedback), here's a streamlined redesign:

**Sketch 1: Welcome/Step-by-Step Wizard (Home Screen)** 

```plaintext
  [Header: Lloyds Logo | "Mortgage Calculator" | Help (?) ]
  -------------------------------------------------------
  | Step 1 of 4: Your Details              [Next >]      |
  | ✓ Simple form fields w/ tooltips       |              |
  |   - Deposit (£)    [tooltip: "e.g. 10%"]             |
  |   - Home Price (£) [tooltip: "Total cost"]            |
  |   - Income (£/yr)  [tooltip: "Annual salary"]         |
  |   - Term (yrs)     [ 25 ] [ 30 ] [Custom]             |
  -------------------------------------------------------
  [Mobile: Stacked, thumb-friendly buttons]
```

**Sketch 2: Results Page**  
```plaintext
  [Back <] Results for Your Mortgage [Save PDF | Share] [>]
  -------------------------------------------------------
  | Monthly Payment: £1,420  [± slider for vars]         |
  | Breakdown Pie Chart: Principal | Interest | Fees     |
  | Tooltip Legend | Interactive: Hover for details      |
  | "How variables affect cost" explainer text           |
  -------------------------------------------------------
  [Footer: "Questions? Chat with us" | Accessibility links]
```

**Key Changes**: Wizard flow fixes navigation (5/15 feedback); tooltips/glossary tackle jargon (3/15); decluttered layout/mobile-ready addresses design/tech issues (9/15).

**Features Implemented**:
- **State Management**: Persists inputs (fixes refresh loss).
- **Responsive CSS**: `@media` for mobile (unresponsive buttons fixed).
- **Feedback**: Real-time calc, error alerts (e.g., "Invalid input").
- **Accessibility**: ARIA labels, high contrast, keyboard nav.

**VS Code Setup**: Used Create React App; extensions: Prettier, Live Server, ESLint. Preview: `npm start`.


<!-- # React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Babel](https://babeljs.io/) (or [oxc](https://oxc.rs) when used in [rolldown-vite](https://vite.dev/guide/rolldown)) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend updating the configuration to enable type-aware lint rules:

```js
export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{ts,tsx}'],
    extends: [
      // Other configs...

      // Remove tseslint.configs.recommended and replace with this
      tseslint.configs.recommendedTypeChecked,
      // Alternatively, use this for stricter rules
      tseslint.configs.strictTypeChecked,
      // Optionally, add this for stylistic rules
      tseslint.configs.stylisticTypeChecked,

      // Other configs...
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
``` -->
