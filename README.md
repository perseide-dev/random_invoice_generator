# Random Receipt Generator API

A NestJS REST API that generates random cash receipts and returns them as binary files (PDF and JPG) for test automation with tools like [n8n](https://n8n.io/) or Postman.

## Architecture

This project strictly follows **Clean Architecture** patterns to keep the domain isolated from external dependencies:

```
src/
├── domain/         # Enterprise rules (Receipt/Items Models, generator interfaces)
├── application/    # Application logic (Use Cases to compose models and generator ports)
└── infrastructure/ # Framework specifics (Controllers, PDF/JPG Services, Auth Guards)
```

## Prerequisites

- Node.js (v18+)
- npm
- Canvas dependencies (if building from source, Node Canvas might require some native build tools)

## Getting Started

1. **Install dependencies:**
   ```bash
   npm install
   ```

2. **Environment Configuration:**
   Copy the example environment variables file and configure your API key.
   ```bash
   cp .env.example .env
   ```
   Open `.env` and assign a secure string to `API_KEY`. Defaults to `test-n8n-secret-key` in `.env` for convenience during testing.

3. **Start the application:**
   ```bash
   npm run start:dev
   ```

## Endpoints

### 1. Generate PDF Receipt
- **URL**: `GET /receipts/random`
- **Headers**: `x-api-key: <YOUR_API_KEY_FROM_ENV>`
- **Response**: Binary `application/pdf`

### 2. Generate JPG Receipt
- **URL**: `GET /receipts/random/image`
- **Headers**: `x-api-key: <YOUR_API_KEY_FROM_ENV>`
- **Response**: Binary `image/jpeg`

## Running Tests

End-to-End tests execute both API endpoints and assert the authorization failures as well as binary content delivery.
Before running tests, ensure `API_KEY=test-n8n-secret-key` is set in your `.env`.

```bash
# E2E test
npm run test:e2e
```

## Usage with n8n

1. Run you API locally or deploy it.
2. In n8n, add an **HTTP Request** node.
3. Configure Method as **GET**, and point the URL to `/receipts/random` or `/receipts/random/image`.
4. Under Headers, specify `x-api-key` and provide your secret token.
5. In Options, set the **Response Format** to `File`.
6. Use the binary output in the next steps of your n8n workflow!
