# Development Setup - NajCalendar

## Prerequisites

### Required Software

**Node.js & Package Manager**
- Node.js 18+ (LTS recommended)
- npm, yarn, or pnpm (pnpm recommended for performance)

**Database**
- PostgreSQL 14+ (local or cloud instance)
- Redis 7+ (for caching and sessions)

**Development Tools**
- Git
- VS Code (recommended) with suggested extensions
- Docker (optional, for containerized development)

### Recommended VS Code Extensions

```json
{
  "recommendations": [
    "bradlc.vscode-tailwindcss",
    "esbenp.prettier-vscode",
    "dbaeumer.vscode-eslint",
    "ms-vscode.vscode-typescript-next",
    "prisma.prisma",
    "formulahendry.auto-rename-tag",
    "christian-kohler.path-intellisense",
    "ms-vscode.vscode-json"
  ]
}
```

## Initial Setup

### 1. Repository Setup

```bash
# Clone the repository
git clone https://github.com/yourusername/najcalendar.git
cd najcalendar

# Install dependencies
pnpm install

# Copy environment variables
cp .env.example .env.local
```

### 2. Environment Configuration

**Required Environment Variables (.env.local)**

```bash
# Database Configuration
DATABASE_URL="postgresql://username:password@localhost:5432/najcalendar"
DIRECT_URL="postgresql://username:password@localhost:5432/najcalendar"

# Redis Configuration
REDIS_URL="redis://localhost:6379"

# NextAuth Configuration
NEXTAUTH_URL="http://localhost:3000"
NEXTAUTH_SECRET="your-super-secret-key-here"

# Email Configuration (Development)
EMAIL_SERVER="smtp://username:password@localhost:1025"
EMAIL_FROM="noreply@najcalendar.local"

# SMS Configuration (Twilio)
TWILIO_ACCOUNT_SID="your_twilio_sid"
TWILIO_AUTH_TOKEN="your_twilio_token"
TWILIO_PHONE_NUMBER="+1234567890"

# File Upload (Vercel Blob or AWS S3)
BLOB_READ_WRITE_TOKEN="vercel_blob_token"

# External APIs
GOOGLE_CLIENT_ID="your_google_oauth_client_id"
GOOGLE_CLIENT_SECRET="your_google_oauth_secret"

# Stripe (for payments)
STRIPE_SECRET_KEY="sk_test_..."
STRIPE_PUBLISHABLE_KEY="pk_test_..."
STRIPE_WEBHOOK_SECRET="whsec_..."

# Development flags
NODE_ENV="development"
```

### 3. Database Setup

**Using PostgreSQL locally with Docker:**

```bash
# Start PostgreSQL and Redis with Docker Compose
docker-compose up -d db redis

# Or install PostgreSQL locally
# macOS with Homebrew:
brew install postgresql redis
brew services start postgresql
brew services start redis

# Ubuntu/Debian:
sudo apt install postgresql redis-server
sudo systemctl start postgresql redis-server
```

**Database initialization:**

```bash
# Generate Prisma client
pnpm db:generate

# Run database migrations
pnpm db:migrate

# Seed the database with sample data
pnpm db:seed
```

### 4. Development Server

```bash
# Start the development server
pnpm dev

# Or start with debugging
pnpm dev:debug

# Start with database studio (optional)
pnpm db:studio
```

The application will be available at:
- **Main app**: http://localhost:3000
- **Prisma Studio**: http://localhost:5555 (if running)

## Development Scripts

### Package.json Scripts

```json
{
  "scripts": {
    "dev": "next dev",
    "dev:debug": "NODE_OPTIONS='--inspect' next dev",
    "build": "next build",
    "start": "next start",
    "lint": "next lint",
    "lint:fix": "next lint --fix",
    "type-check": "tsc --noEmit",
    "format": "prettier --write .",
    "format:check": "prettier --check .",

    "db:generate": "prisma generate",
    "db:migrate": "prisma migrate dev",
    "db:migrate:reset": "prisma migrate reset",
    "db:seed": "tsx prisma/seed.ts",
    "db:studio": "prisma studio",
    "db:push": "prisma db push",

    "test": "vitest",
    "test:ui": "vitest --ui",
    "test:coverage": "vitest --coverage",
    "test:e2e": "playwright test",
    "test:e2e:ui": "playwright test --ui",

    "prepare": "husky install"
  }
}
```

### Database Commands

```bash
# Generate Prisma client after schema changes
pnpm db:generate

# Create and apply new migration
pnpm db:migrate

# Reset database (WARNING: destroys all data)
pnpm db:migrate:reset

# Seed database with sample data
pnpm db:seed

# Open Prisma Studio
pnpm db:studio

# Push schema changes without migration (development only)
pnpm db:push
```

## Project Structure

```
najcalendar/
├── .env.local                 # Environment variables
├── .env.example              # Environment template
├── next.config.js            # Next.js configuration
├── tailwind.config.js        # Tailwind CSS configuration
├── tsconfig.json             # TypeScript configuration
├── package.json              # Dependencies and scripts
├── prisma/
│   ├── schema.prisma         # Database schema
│   ├── migrations/           # Database migrations
│   └── seed.ts               # Database seeding script
├── public/                   # Static assets
├── src/
│   ├── app/                  # Next.js App Router pages
│   ├── components/           # Reusable UI components
│   ├── lib/                  # Utility functions
│   ├── server/               # Server-side code
│   │   ├── api/              # tRPC routers
│   │   └── db.ts             # Database client
│   ├── styles/               # Global styles
│   └── types/                # TypeScript type definitions
├── docs/                     # Project documentation
└── tests/                    # Test files
```

## Development Workflow

### 1. Feature Development

```bash
# Create new feature branch
git checkout -b feature/booking-calendar

# Make changes and commit
git add .
git commit -m "feat: add booking calendar component"

# Push and create PR
git push origin feature/booking-calendar
```

### 2. Database Schema Changes

```bash
# 1. Modify prisma/schema.prisma
# 2. Generate and apply migration
pnpm db:migrate

# 3. Update seed data if needed
# Edit prisma/seed.ts
pnpm db:seed
```

### 3. Adding New API Endpoints

```bash
# 1. Create router file
touch src/server/api/routers/example.ts

# 2. Add procedures to router
# 3. Export router in src/server/api/root.ts

# 4. Use in components with tRPC client
```

### 4. Testing

```bash
# Run unit tests
pnpm test

# Run tests with UI
pnpm test:ui

# Run E2E tests
pnpm test:e2e

# Run tests with coverage
pnpm test:coverage
```

## Code Quality Tools

### ESLint Configuration

```javascript
// .eslintrc.cjs
module.exports = {
  extends: [
    "next/core-web-vitals",
    "@typescript-eslint/recommended",
    "prettier"
  ],
  parser: "@typescript-eslint/parser",
  parserOptions: {
    project: "./tsconfig.json"
  },
  plugins: ["@typescript-eslint"],
  rules: {
    "@typescript-eslint/consistent-type-imports": "warn",
    "@typescript-eslint/no-unused-vars": ["error", { argsIgnorePattern: "^_" }],
    "@typescript-eslint/no-explicit-any": "warn"
  }
};
```

### Prettier Configuration

```javascript
// .prettierrc.cjs
module.exports = {
  semi: true,
  singleQuote: false,
  tabWidth: 2,
  trailingComma: "es5",
  printWidth: 80,
  plugins: ["prettier-plugin-tailwindcss"]
};
```

### Husky Git Hooks

```bash
# .husky/pre-commit
#!/usr/bin/env sh
. "$(dirname -- "$0")/_/husky.sh"

pnpm lint
pnpm type-check
pnpm format:check
```

## Testing Setup

### Vitest Configuration

```javascript
// vitest.config.ts
import { defineConfig } from 'vitest/config';
import react from '@vitejs/plugin-react';

export default defineConfig({
  plugins: [react()],
  test: {
    environment: 'jsdom',
    setupFiles: ['./tests/setup.ts'],
    coverage: {
      reporter: ['text', 'json', 'html'],
      exclude: ['node_modules/', 'tests/']
    }
  }
});
```

### Playwright Configuration

```javascript
// playwright.config.ts
import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests/e2e',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: 'html',
  use: {
    baseURL: 'http://localhost:3000',
    trace: 'on-first-retry'
  },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'firefox', use: { ...devices['Desktop Firefox'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } }
  ],
  webServer: {
    command: 'pnpm dev',
    url: 'http://localhost:3000',
    reuseExistingServer: !process.env.CI
  }
});
```

## Docker Development (Optional)

### Docker Compose Setup

```yaml
# docker-compose.yml
version: '3.8'

services:
  db:
    image: postgres:15
    environment:
      POSTGRES_DB: najcalendar
      POSTGRES_USER: dev
      POSTGRES_PASSWORD: devpassword
    ports:
      - "5432:5432"
    volumes:
      - postgres_data:/var/lib/postgresql/data

  redis:
    image: redis:7
    ports:
      - "6379:6379"
    volumes:
      - redis_data:/data

  mailhog:
    image: mailhog/mailhog
    ports:
      - "1025:1025"  # SMTP
      - "8025:8025"  # Web UI

volumes:
  postgres_data:
  redis_data:
```

### Development with Docker

```bash
# Start services
docker-compose up -d

# Stop services
docker-compose down

# View logs
docker-compose logs -f db
```

## Troubleshooting

### Common Issues

**Database Connection Issues**
```bash
# Check if PostgreSQL is running
pg_isready -h localhost -p 5432

# Reset database if corrupted
pnpm db:migrate:reset
```

**Node Modules Issues**
```bash
# Clear cache and reinstall
rm -rf node_modules pnpm-lock.yaml .next
pnpm install
```

**Port Already in Use**
```bash
# Find and kill process using port 3000
lsof -ti:3000 | xargs kill -9

# Or use different port
PORT=3001 pnpm dev
```

### Performance Issues

**Slow Database Queries**
```bash
# Enable query logging in development
DATABASE_URL="postgresql://user:pass@localhost:5432/db?log=query"
```

**Memory Issues**
```bash
# Increase Node.js memory limit
NODE_OPTIONS="--max-old-space-size=4096" pnpm dev
```

## Additional Tools

### Recommended Browser Extensions

- **React Developer Tools**: Debug React components
- **Redux DevTools**: Debug state management
- **Lighthouse**: Performance auditing
- **axe DevTools**: Accessibility testing

### Database Management

**GUI Tools**
- **Prisma Studio**: `pnpm db:studio`
- **pgAdmin**: Web-based PostgreSQL admin
- **TablePlus**: Native database client

**CLI Tools**
```bash
# Connect to database directly
psql postgresql://username:password@localhost:5432/najcalendar

# Export/import database
pg_dump najcalendar > backup.sql
psql najcalendar < backup.sql
```

## Getting Help

### Documentation Resources
- **Next.js Docs**: https://nextjs.org/docs
- **tRPC Docs**: https://trpc.io/docs
- **Prisma Docs**: https://prisma.io/docs
- **Tailwind CSS**: https://tailwindcss.com/docs

### Community Support
- **Project Issues**: GitHub Issues tab
- **Discord/Slack**: Development team channels
- **Stack Overflow**: Tag questions with relevant technologies

This development setup ensures a consistent, productive development environment for all team members working on NajCalendar.