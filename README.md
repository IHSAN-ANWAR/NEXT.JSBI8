# BI8 Order App

A Next.js (App Router) project using React 19 and Tailwind v4. Includes Jest + Testing Library for unit tests.

## Quick Start

- **Install dependencies**
  ```bash
  npm install
  ```

- **Run dev server**
  ```bash
  npm run dev
  # http://localhost:3000
  ```

- **Run tests**
  ```bash
  npm test
  # Watch mode
  npm run test:watch
  # Coverage
  npm run test:coverage
  ```

## Scripts

- **dev**: Start Next.js in dev mode with Turbopack.
- **build**: Build the app with Turbopack.
- **start**: Start the production build.
- **lint**: Run ESLint.
- **test**: Run Jest.
- **test:watch**: Run Jest in watch mode.
- **test:coverage**: Run Jest with coverage.

## Testing Setup

- Config: `jest.config.js` using `next/jest` with `jsdom` environment.
- Setup file: `setupTests.js` adding `@testing-library/jest-dom` matchers.
- Example test: `__tests__/Header.test.jsx` for `app/Header.js`.

### Example: Header test

```jsx
// __tests__/Header.test.jsx
import { render, screen } from '@testing-library/react';
import Header from '../app/Header';

test('shows logo', () => {
  render(<Header />);
  expect(screen.getByText('Bi8')).toBeInTheDocument();
});
```

## How to Implement a Single Functionality (Step-by-step)

The following steps describe how to add a small feature and its test. As an example, we’ll add a new nav link to the header and ensure it appears in the UI.

1. **Update component** (`app/Header.js`)
   - Add a new link (e.g., `Pricing`) inside the desktop and mobile menus.

2. **Add a test** (`__tests__/Header.test.jsx`)
   - Assert the new link renders:
   ```jsx
   import { render, screen } from '@testing-library/react';
   import Header from '../app/Header';
   jest.mock('../app/LoginModal', () => () => null);
   jest.mock('../app/SupportModal', () => () => null);
   jest.mock('../app/OrderModal', () => () => null);

   test('renders Pricing link', () => {
     render(<Header />);
     expect(screen.getAllByText('Pricing')[0]).toBeInTheDocument();
   });
   ```

3. **Run tests**
   ```bash
   npm test
   ```

4. **Refactor or fix**
   - If tests fail, update the component or test until green.

## Project Structure (relevant parts)

- `app/` — Next.js App Router pages/components.
- `app/Header.js` — Site header with navigation and modals.
- `__tests__/` — Unit tests (Jest + Testing Library).
- `jest.config.js` — Jest configuration via `next/jest`.
- `setupTests.js` — Jest setup for DOM matchers.

## Notes

- Portal or modal-heavy components are mocked in tests to keep them fast and stable.
- If you add path aliases in `jsconfig.json`/`tsconfig.json`, update `moduleNameMapper` in `jest.config.js` accordingly.
