# MyFirstApp

The service catalog flows from PostgreSQL through Spring Boot to React. A service can have many features, and each feature belongs to one service through `service_features.service_id`. The API uses a left join so services with zero features still appear.

## Run locally

1. Start PostgreSQL and make sure the database configured in `backend/.env` exists. From the project root, run the schema and seed scripts against that database. Substitute the username from `backend/.env`.

   ```sh
   psql -h localhost -U YOUR_DB_USERNAME -d my_first_app -v ON_ERROR_STOP=1 \
     -f backend/sql/01-schema.sql -f backend/sql/02-seed-services.sql
   ```

   The seed inserts missing sample services and their features. Existing service records retain their current data.

2. In `backend`, run `mvn spring-boot:run` using Java 21 or newer.
3. In `vite-project`, run `npm run dev` using Node.js 22.12 or newer on the 22 line. Vite forwards `/api` to Spring Boot on port 8080. Set `BACKEND_URL` in the frontend's `.env.local` if the backend uses another address.

| URL | Expected result |
| --- | --- |
| `http://localhost:8080/api/health` | PostgreSQL connection and row counts |
| `http://localhost:8080/api/services` | Service catalog with ordered features |
| `http://localhost:8080/api/services/web` | Web development service |
| `http://localhost:8080/api/services/unknown` | HTTP 404 |
| `http://localhost:5173/services/web` | React detail page using the live catalog |

## Classroom topics

- **SQL fundamentals and DDL/DML** use `backend/sql/01-schema.sql` and `02-seed-services.sql`.
- **Joins and subqueries** use the read-only examples in `backend/sql/03-classroom-queries.sql`.
- **Frontend–backend–database connection** follows `ServiceRepository → ServiceCatalog → ServiceResponse → ServiceController → React`. The exception handler turns an unknown slug into HTTP 404.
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

You can also install [eslint-plugin-react-x](https://npmx.dev/package/eslint-plugin-react-x) and [eslint-plugin-react-dom](https://npmx.dev/package/eslint-plugin-react-dom) for React-specific lint rules:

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
