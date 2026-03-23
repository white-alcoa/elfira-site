# ElfiraGroup

Premium FiveM (QB-Core) scripts store with user accounts and license management.

## Stack

- **Frontend:** Next.js 14 (App Router)
- **Backend:** Next.js API Routes
- **Database:** PostgreSQL
- **Auth:** JWT (localStorage)
- **Styling:** TailwindCSS

## Quick Start

### 1. Install dependencies

```bash
npm install
```

### 2. Set up PostgreSQL

**Option A: Docker**

```bash
docker compose up -d
```

**Option B: Local PostgreSQL**

Create a database named `elfiragroup` and set your connection string.

Create `.env.local` (or copy from `.env.example`):

```
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/elfiragroup
JWT_SECRET=your-secure-random-secret
```

### 3. Initialize database

```bash
npm run db:setup
npm run db:seed
```

### 4. Run the app

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Project Structure

```
/app
  /api
    /login
    /register
    /scripts
    /my-licenses
    /tebex-webhook
  /dashboard
  /login
  /register
  page.tsx (landing)
/components
  Navbar
  ProductCard
/lib
  db.ts
  jwt.ts
  license.ts
/scripts
  setup-db.js
  seed-db.js
```

## Tebex Integration

1. Buy buttons redirect to: `https://elfiragroup.tebex.io/package/{id}?email={userEmail}`
2. Set `tebex_package_id` in the `scripts` table to match your Tebex package IDs
3. Configure the webhook in Tebex: `POST /api/tebex-webhook`
4. When a purchase completes, the webhook creates a license automatically

## License Format

Keys are generated as: `ELFIRA-XXXXXX` (6 alphanumeric characters)

## Production Checklist

- [ ] Set strong `JWT_SECRET`
- [ ] Use a production PostgreSQL instance
- [ ] Configure Tebex webhook secret
- [ ] Update Tebex base URL if different
