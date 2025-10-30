AI prompts used for major project parts

Below are the prompts used (or equivalent prompts issued) when generating or modifying major parts of this project. Include these prompts in your project README if you used AI to scaffold or modify code.

1) Integration tests (NestJS + supertest)
```
Create an integration test file for the ExchangeController that boots a Nest testing module and uses supertest to call GET /rates and GET /convert endpoints. Assert HTTP status codes and response shapes.
```

2) Fix TypeScript supertest import compatibility
```
When TypeScript complains that the imported supertest object is not callable, modify the test import to a default import and/or add a minimal ambient declaration so tsc can compile in environments without @types/supertest.
```

3) Dockerfile - multi-stage build
```
Create a Dockerfile with a multi-stage build for a Node.js TypeScript app: builder stage that runs npm ci and tsc to output dist/, and a runner stage that installs only production dependencies and copies dist/; set CMD to run node dist/main.js.
```

4) docker-compose.yml
```
Add a docker-compose.yml to run the service locally on port 3000, map environment variables from a .env file, and include a healthcheck that calls /health using curl.
```

5) Integration tests against container (HTTP)
```
Create an integration test that uses axios to call a running container at http://localhost:3000 (or TEST_BASE_URL) to verify /rates and /convert endpoints work end-to-end. These tests should be runnable after docker-compose up.
```

6) Cloud Run production Dockerfile
```
Create Dockerfile.prod optimized for Google Cloud Run: build stage compiles TypeScript, runner stage installs production deps, add curl for healthchecks, set PORT default to 8080, add HEALTHCHECK directive, and CMD to run node dist/main.js.
```
