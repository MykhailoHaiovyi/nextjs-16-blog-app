# Next.js Blog App

A modern blog application built with Next.js 16 and Convex, featuring real-time updates, user authentication, and presence tracking.

## Tech Stack

### Frontend

- **Next.js 16.1.6** - React 19 framework with App Router
- **Tailwind CSS 4** - Utility-first CSS framework
- **shadcn/ui** - Component library built on Radix UI primitives
- **Lucide React** - Icon library
- **next-themes** - Dark/light mode support

### Backend

- **Convex** - Real-time database and serverless functions
- **@convex-dev/better-auth** - Authentication integration
- **@convex-dev/presence** - Real-time user presence tracking

### Forms & Validation

- **React Hook Form** - Form state management
- **Zod 4** - Schema validation

### Utilities

- **Sonner** - Toast notifications
- **clsx + tailwind-merge** - Class name utilities

## Features

- Blog posts with full-text search (title and body)
- Comments on posts
- Email/password authentication
- Real-time presence tracking on posts
- Image uploads via Convex storage
- Dark/light theme toggle

## Prerequisites

- Node.js 18+
- pnpm
- [Convex account](https://convex.dev)

## Environment Variables

Create a `.env.local` file in the root directory:

```env
NEXT_PUBLIC_CONVEX_URL=<your-convex-deployment-url>
CONVEX_DEPLOYMENT=<your-deployment-name>
SITE_URL=http://localhost:3000
```

## Getting Started

### 1. Install dependencies

```bash
pnpm install
```

### 2. Set up Convex

Run the Convex development command:

```bash
npx convex dev
```

This will:
- Create or link a Convex project
- Deploy the schema and functions
- Generate `.env.local` with `NEXT_PUBLIC_CONVEX_URL`

### 3. Configure SITE_URL

Add `SITE_URL` to your `.env.local`:

```env
SITE_URL=http://localhost:3000
```

### 4. Set Convex environment variable

In the [Convex Dashboard](https://dashboard.convex.dev), add the `SITE_URL` environment variable to your deployment:

1. Open your project in the Convex Dashboard
2. Go to Settings > Environment Variables
3. Add `SITE_URL` with value `http://localhost:3000`

### 5. Run the development server

In a separate terminal (keep `npx convex dev` running):

```bash
pnpm dev
```

Open [http://localhost:3000](http://localhost:3000) in your browser.

## Project Structure

```
├── app/                    # Next.js App Router
│   ├── (shared-layout)/    # Routes with shared layout
│   │   ├── blog/           # Blog pages
│   │   └── create/         # Create post page
│   ├── api/                # API routes
│   ├── auth/               # Authentication pages
│   └── schemas/            # Zod validation schemas
├── components/
│   ├── ui/                 # Reusable UI components
│   └── web/                # Feature components
├── convex/                 # Convex backend
│   ├── auth.ts             # Authentication setup
│   ├── comments.ts         # Comment mutations/queries
│   ├── posts.ts            # Post mutations/queries
│   ├── presence.ts         # Presence tracking
│   └── schema.ts           # Database schema
├── lib/                    # Utilities
│   ├── auth-client.ts      # Client-side auth
│   ├── auth-server.ts      # Server-side auth
│   └── utils.ts            # Helper functions
└── public/                 # Static assets
```

## Deployment

### Deploy to Vercel

1. Push your code to a Git repository
2. Import the project in [Vercel](https://vercel.com)
3. Add environment variables:
   - `NEXT_PUBLIC_CONVEX_URL`
   - `CONVEX_DEPLOYMENT`
   - `SITE_URL` (your production URL)

### Deploy Convex to production

```bash
npx convex deploy
```

Update the `SITE_URL` environment variable in the Convex Dashboard to your production URL.

## Scripts

| Command | Description |
|---------|-------------|
| `pnpm dev` | Start Next.js development server |
| `pnpm build` | Build for production |
| `pnpm start` | Start production server |
| `pnpm lint` | Run ESLint |
| `npx convex dev` | Start Convex dev server |
| `npx convex deploy` | Deploy Convex to production |
