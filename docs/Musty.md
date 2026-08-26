# Musty

A small, opinionated starter app for the Musty project.

Overview
- Minimal Node.js + Express application scaffolded to provide a basic API and CI.
- Includes a health endpoint, tests, Dockerfile, and GitHub Actions CI.

Run locally
1. Checkout the branch:
   git fetch origin
   git checkout app-init

2. Install dependencies:
   npm install

3. Start the app:
   npm start

4. Test:
   npm test

Endpoints
- GET / -> { message: 'Welcome to Musty' }
- GET /health -> { status: 'ok' }

Files of interest
- src/index.js — app entrypoint
- src/routes/health.js — health endpoint
- tests/basic.test.js — basic tests using supertest + jest
- Dockerfile — container image
- .github/workflows/ci.yml — CI workflow

License
- MIT (see LICENSE file)
