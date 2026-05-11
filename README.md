# SilentSiren AI - Emergency Response Platform

SilentSiren AI is a production-grade emergency response platform that uses multimodal AI to detect distress signals and coordinate with trusted contacts and emergency services.

## Project Structure

```text
├── apps/
│   ├── frontend/     # Next.js 15 App Router + Tailwind
│   └── backend/      # Node.js + Express + TypeScript
├── packages/
│   └── shared/       # Shared TypeScript types and utilities
├── docker-compose.yml # Local development orchestration
└── .env.example      # Environment variable template
```

## Tech Stack

- **Frontend:** Next.js 15, Tailwind CSS, Framer Motion
- **Backend:** Express, TypeScript, Zod, Winston
- **AI:** Gemini 1.5 Flash (via Google AI SDK)
- **Database:** PostgreSQL
- **Deployment:** Railway / Docker

## Getting Started

### Prerequisites

- Node.js >= 18
- Docker & Docker Compose

### Installation

1. Clone the repository.
2. Copy `.env.example` to `.env` and fill in the required keys.
3. Install dependencies:
   ```bash
   npm install
   ```

### Running Locally

**Using Docker (Recommended):**
```bash
docker-compose up --build
```

**Manual Development:**
1. Start the shared package:
   ```bash
   cd packages/shared && npm run dev
   ```
2. Start the backend:
   ```bash
   cd apps/backend && npm run dev
   ```
3. Start the frontend:
   ```bash
   cd apps/frontend && npm run dev
   ```

## Phase 1 Accomplishments

- [x] Monorepo architecture with TurboRepo
- [x] Shared types package
- [x] Express backend with Zod env validation
- [x] Next.js 15 frontend foundation
- [x] Structured logging with Winston
- [x] Security middleware (Helmet, CORS)
- [x] Dockerization for all services
- [x] Environment variable validation
