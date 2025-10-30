# Currency Converter API

## Overview
A production-ready currency conversion API built with NestJS and TypeScript. Features include:

- Real-time currency conversion using Open Exchange Rates
- In-memory caching to optimize API usage
- Docker containerization for easy deployment
- Comprehensive test suite (unit & integration)
- Health checks and monitoring endpoints

### API Endpoints

- `GET /convert?from=USD&to=EUR&amount=100` - Convert currencies
- `GET /rates` - Get latest exchange rates
- `GET /health` - Service health check

## Prerequisites

- Node.js (v22+ recommended)
- npm (included with Node.js)
- Docker (optional, for containerized deployment)
- Open Exchange Rates API key
## Getting Started

### 1. Install Dependencies

```bash
# Install project dependencies
npm install
```

### 2. Configuration

Create a `.env` file in the project root:

```ini
# Required: Your Open Exchange Rates API key
OXR_APP_ID=your_api_key_here

# Optional: Cache duration in seconds (default: 600)
CACHE_TTL_SECONDS=600

# Optional: Server port (default: 3000)
PORT=3000
```

### 3. Development Mode

```bash
# Start development server with hot-reload
npm run dev

# Run unit tests
npm test

# Run tests in watch mode
npm run test:watch
```

### 4. Production Build

```bash
# Build the TypeScript project
npm run build

# Start production server
npm run start:prod
```

## Deployment

### Local Docker Deployment

```bash
# Start the service
npm run docker:up

# View logs
docker-compose logs -f

# Stop the service
npm run docker:down
```

### Manual Docker Commands

```bash
# Build the image
npm run docker:build
# or: docker build -t currency-converter-nestjs .

# Run the container
docker run -p 3000:3000 --env-file .env currency-converter-nestjs
```

### Integration Testing

```bash
# Start the container (if not running)
npm run docker:up

# Run integration tests against the container
npm run test:integration
```

### Cloud Deployment (Google Cloud Run)

1. Install Google Cloud CLI and authenticate:
```bash
# Install gcloud CLI from https://cloud.google.com/sdk/docs/install
gcloud auth login
gcloud config set project YOUR_PROJECT_ID
```

2. Enable required APIs:
```bash
gcloud services enable cloudbuild.googleapis.com run.googleapis.com
```

3. Build and push the container:
```bash
# Set your region
gcloud config set run/region us-central1

# Build and push to Google Container Registry
gcloud builds submit --tag gcr.io/YOUR_PROJECT_ID/currency-converter
```

4. Deploy to Cloud Run:
```bash
gcloud run deploy currency-converter \
  --image gcr.io/YOUR_PROJECT_ID/currency-converter \
  --platform managed \
  --allow-unauthenticated \
  --set-env-vars OXR_APP_ID=your_api_key,CACHE_TTL_SECONDS=600
```

5. Get the service URL:
```bash
gcloud run services describe currency-converter \
  --platform managed \
  --region us-central1 \
  --format 'value(status.url)'
```

Your API will be available at the URL provided by the last command.

## API Documentation
### Currency Conversion
```http
GET /convert?from=USD&to=EUR&amount=100
```
Curl
```
curl --location 'http://localhost:3000/convert?from=USD&to=EUR&amount=100'
```
Response:
```json
{
  "from": "USD",
  "to": "EUR",
  "amount": 100,
  "converted": 85.7989,
  "rate": 0.857989,
  "timestamp": 1761638400
}
```

### Get Exchange Rates
```http
GET /rates
```
Curl
```
curl --location 'http://localhost:3000/rates'
```
Response:
```json
{
  "disclaimer": "Usage subject to terms: https://openexchangerates.org/terms",
  "license": "https://openexchangerates.org/license",
  "timestamp": 1761638400,
  "base": "USD",
  "rates": {
    "EUR": 0.857989,
    "GBP": 0.74836,
    "JPY": 113.955
    // ... other rates
  }
}
```

### Health Check
```http
GET /health
```

Response:
```json
{
  "status": "ok",
  "timestamp": "2025-10-28T08:27:18.963Z"
}
```

## Project Structure

```
currency-converter-nestjs/
├── src/
│   ├── exchange/           # Exchange rate module
│   │   ├── exchange.controller.ts
│   │   ├── exchange.service.ts
│   │   └── exchange.module.ts
│   ├── app.module.ts
│   └── main.ts
├── test/
│   └── integration/        # Integration tests
├── Dockerfile             # Multi-stage build
├── docker-compose.yml     # Container orchestration
├── jest.config.js         # Test configuration
├── package.json
└── tsconfig.json
```

## Technical Details

### Architecture
- Built with NestJS framework
- TypeScript for type safety
- Jest for testing (unit + integration)
- Docker multi-stage builds for optimal image size
- In-memory caching with node-cache

### Caching Strategy
- Exchange rates cached in memory (default: 10 minutes)
- Configurable TTL via `CACHE_TTL_SECONDS`
- Automatic cache invalidation
- Cache-first strategy with fallback to API

### Testing Strategy
- Unit tests with Jest
- Integration tests against running container
- HTTP-level API testing
- Mocked external services where appropriate

## Notes & Limitations
- Free tier of Open Exchange Rates API does not provide direct conversion
- Conversion is calculated client-side using latest rates
- Base currency is USD in free tier
- Rate limits apply to Open Exchange Rates API calls

## AI prompts
AI prompts used to generate or modify major parts of this project are recorded in `PROMPTS_USED.md`.

