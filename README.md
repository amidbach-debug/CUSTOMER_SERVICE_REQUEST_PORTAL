# Customer Service Request Portal

A React + TypeScript customer service request portal built with Vite. The current implementation is a frontend-only application that demonstrates authentication, protected routes, request listing, request creation, request details, and status updates using local mock data.

## Solution overview

The application provides a lightweight customer service workflow:

- User sign-in and account registration.
- Session persistence in browser storage.
- Protected request-management routes.
- Request listing with pagination and request details.
- Creation of new service requests.
- Request status updates.
- Client-side validation for authentication forms.
- Mocked authentication and request operations so the application can run without a backend.

The current solution is intentionally backend-independent and is suitable as a frontend prototype or technical-assessment implementation.

## Technology and library choices

- **React 19** — component-based UI development.
- **TypeScript** — static typing and safer application contracts.
- **Vite** — fast development server and production bundling.
- **React Router** — client-side routing and protected routes.
- **React Hook Form** — form state and submission handling.
- **Zod** — schema-based form validation.
- **@hookform/resolvers** — integration between Zod and React Hook Form.
- **Lucide React** — accessible, lightweight interface icons.
- **Oxlint** — fast JavaScript/TypeScript/React linting.
- **CSS** — application styling without introducing a large UI framework.

## Architecture summary

The application follows a small feature-oriented React architecture:

```text
src/
├── components/       # Shared UI and layout components
├── contexts/         # Authentication and request state
├── features/
│   ├── auth/         # Authentication feature boundaries
│   └── requests/     # Request feature boundaries and types
├── mocks/             # Mock users, sessions, and requests
├── pages/             # Route-level screens
├── routes/            # Route configuration and protection
├── services/          # Service abstraction for authentication
├── styles/            # Feature-specific styles
├── types/             # Shared TypeScript types
└── utils/             # Validation schemas and utilities
```

The main application flow is:

1. `main.tsx` creates the React root and browser router.
2. `App.tsx` composes `AuthProvider`, `RequestsProvider`, and application routes.
3. `ProtectedRoute` prevents unauthenticated access to `/requests`.
4. `AuthContext` exposes authentication state and delegates operations to `authService`.
5. `RequestsContext` manages the request collection and simulates asynchronous API operations.
6. Pages consume context APIs rather than directly manipulating mock data.

This separation keeps UI concerns independent from authentication/request service concerns and makes a future backend integration easier.

## Local setup instructions

### Prerequisites

- Node.js 20+ recommended.
- npm 10+ recommended.

### Install dependencies

```bash
npm install
```

### Start the development server

```bash
npm run dev
```

Vite will print the local URL in the terminal, normally:

```text
http://localhost:5173
```

### Production build

```bash
npm run build
```

### Preview the production build

```bash
npm run preview
```

## OIDC provider configuration

**Current status:** OIDC is not implemented in this version. Authentication is intentionally mocked through `src/mocks/authMock.ts` and `src/services/authService.ts`.

For a production deployment, the mock authentication layer should be replaced with an OIDC/OAuth 2.0 authorization-code flow using PKCE and a trusted identity provider such as Keycloak, Auth0, Okta, Microsoft Entra ID, or another standards-compliant provider.

A future OIDC configuration should define at least:

- Issuer URL.
- Client ID.
- Redirect URI.
- Post-logout redirect URI.
- Required scopes, normally including `openid`, `profile`, and `email`.
- Allowed application origins/redirect URLs in the identity provider.
- Token/session handling strategy.

For a browser-based SPA, a public client with Authorization Code + PKCE should be preferred. Client secrets must not be embedded in the React application.

## API-mocking approach

The project currently uses in-memory/local browser mocks instead of HTTP API calls.

### Authentication

`src/mocks/authMock.ts` provides:

- A demo user.
- Local registration.
- User lookup by email.
- Session persistence.
- Session cleanup on logout.
- Conversion of internal mock users to public user objects without exposing passwords to the application session.

`src/services/authService.ts` provides a service boundary around these operations and adds simulated latency to resemble asynchronous API behavior.

Demo credentials:

```text
Email: demo@portal.local
Password: Password123
```

### Service requests

`src/mocks/requests.ts` contains the initial request dataset.

`src/contexts/RequestsContext.tsx` simulates API operations by:

- Loading mock request data.
- Adding artificial network latency.
- Creating request IDs and timestamps.
- Adding new requests to the local state.
- Updating request status.

This approach makes the UI independently testable without requiring a running backend. For production, these context operations can be replaced or adapted to call REST/GraphQL endpoints while keeping the page-level API mostly unchanged.

## Development, lint, test, and build commands

Available npm scripts:

| Command | Purpose |
|---|---|
| `npm run dev` | Starts the Vite development server |
| `npm run lint` | Runs Oxlint |
| `npm run build` | Runs TypeScript project checks and creates the Vite production bundle |
| `npm run preview` | Serves the production build locally |

### Testing

There is currently **no automated test runner configured** in `package.json`.

Therefore, there is no `npm test` command at present. Automated unit/component testing should be added before production use.

A recommended future stack would be:

- **Vitest** for unit and integration tests.
- **React Testing Library** for component/user-flow tests.
- **MSW (Mock Service Worker)** for HTTP-level API mocking.
- **Playwright** for end-to-end browser tests.

## Testing strategy

The current implementation is primarily validated through TypeScript compilation, linting, and manual browser verification.

Recommended automated coverage should include:

### Unit tests

- Authentication validation schemas.
- Authentication service success/failure cases.
- Request state transformations.
- Status update behavior.
- Utility functions.

### Component/integration tests

- Login validation and error messages.
- Registration validation.
- Successful login and redirect to `/requests`.
- Protected route redirection for unauthenticated users.
- Request creation.
- Request status changes.
- Request-not-found handling.

### End-to-end tests

At minimum, cover:

1. Open the portal.
2. Sign in with the demo account.
3. View the request list.
4. Open a request.
5. Change its status.
6. Create a new request.
7. Log out and verify protected-route behavior.

When a real API is introduced, tests should use isolated test data and mock external identity/API dependencies where appropriate.

## GitHub Actions workflow description

The repository includes a GitHub Actions CI workflow at:

```text
.github/workflows/ci.yml
```

The workflow runs automatically for pushes and pull requests targeting the `main`, `master`, or `develop` branches.

### CI pipeline

```text
Checkout repository
        ↓
Setup Node.js 20
        ↓
npm ci
        ↓
npm run lint
        ↓
npm run build
```

The workflow uses:

- `actions/checkout@v4` to retrieve the repository.
- `actions/setup-node@v4` with Node.js 20 and npm dependency caching.
- `npm ci` for reproducible dependency installation from the lockfile.
- `npm run lint` to enforce code-quality checks.
- `npm run build` to verify TypeScript compilation and the Vite production build.

The workflow uses `permissions: contents: read` to follow the principle of least privilege.

### Tests

The project currently has no `npm test` script or automated test runner configured, so the CI workflow does not execute a test step yet. Once Vitest/React Testing Library or another test framework is added, the workflow should be extended with:

```yaml
- name: Test
  run: npm test
```

A future CI pipeline can also add dependency auditing, accessibility checks, end-to-end tests, and deployment after successful quality checks.


## Security and accessibility considerations

### Security

Current safeguards and considerations:

- Protected application routes require an authenticated mock session.
- Authentication forms use schema validation.
- Password values are removed from the public user representation before session storage.
- No backend secrets are required or embedded in the application.
- The project is explicitly a mock frontend and should not be treated as production-grade authentication.

Important production improvements:

- Replace mock authentication with OIDC Authorization Code + PKCE.
- Avoid storing sensitive tokens in insecure browser storage where possible.
- Enforce authorization on the backend; frontend route protection alone is not a security boundary.
- Validate and authorize every request operation server-side.
- Use HTTPS in all non-local environments.
- Apply appropriate CSP, CORS, CSRF, rate limiting, and security headers at deployment/API level.
- Do not expose secrets through `VITE_*` environment variables.
- Add dependency and vulnerability scanning to CI.

### Accessibility

The UI already includes several accessibility-oriented practices:

- Semantic form controls with associated labels.
- `aria-invalid` and `aria-describedby` for validation feedback.
- `role="alert"` for important form errors.
- `role="status"` and `aria-live="polite"` for loading states.
- Native form controls and buttons.
- Keyboard-friendly navigation through standard HTML controls.
- `autoComplete` attributes on authentication fields.

Further improvements should include a formal WCAG 2.1 AA audit, keyboard-only testing, visible focus-state verification, color-contrast verification, screen-reader testing, and accessible confirmation/error patterns for asynchronous request updates.

## Known limitations

- Authentication is fully mocked and is **not suitable for production**.
- User accounts and sessions are stored in browser `localStorage`.
- Passwords are stored in mock local storage and are not hashed; this is acceptable only for the demo/mock implementation.
- There is no real backend or persistent database.
- Service requests are not persisted across browser sessions.
- There is no real API integration.
- OIDC/OAuth is not implemented.
- No environment-specific configuration is currently required.
- No automated test framework is configured yet.
- No GitHub Actions CI workflow is currently included.
- Request IDs are generated using `Math.random()`, which is not appropriate as a production identifier strategy.
- Request status changes have no backend authorization or audit trail.
- The current frontend does not implement production-grade error handling, retry policies, caching, or optimistic updates.
- The current architecture is intentionally lightweight and would need additional API/data-access abstractions as the application grows.

## Demo credentials

```text
Email: demo@portal.local
Password: Password123
```
