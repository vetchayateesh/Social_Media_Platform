# Testing Strategy

## Backend
- Unit tests for middleware and utility logic.
- Integration tests for API health and route behavior.
- Run with `npm test` inside `backend/`.

## Frontend
- Component tests with React Testing Library.
- API flow tests can be extended with MSW.
- Run with `npm test -- --watchAll=false` inside `frontend/`.

## Next Additions
- Add end-to-end tests with Playwright in `tests/e2e/`.
- Add contract tests for upload and notification payloads.
