# Frontend - Next.js Healthcare App

A Next.js 15 application with Clerk authentication for the healthcare consultation assistant.

## What It Does

- Landing page with sign-in/sign-up using Clerk
- Authenticated consultation form at `/product`
- Collects patient name, visit date, and doctor notes
- Streams AI-generated summaries from the backend

## Development

```bash
cd week-1/frontend

# Install dependencies
npm install

# Start development server
npm run dev
```

Open http://localhost:3000

## Environment Variables

Required in `.env.local`:
- `NEXT_PUBLIC_CLERK_PUBLISHABLE_KEY`
- `CLERK_SECRET_KEY`
- `NEXT_PUBLIC_CLERK_SIGN_IN_URL`
- `NEXT_PUBLIC_CLERK_SIGN_UP_URL`
- `NEXT_PUBLIC_CLERK_AFTER_SIGN_IN_URL`
- `NEXT_PUBLIC_API_URL` (backend URL, defaults to http://localhost:8000)

## Build for Production

```bash
npm run build
npm start
```
