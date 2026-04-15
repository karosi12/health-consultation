# Week 1 - Healthcare Consultation Assistant

A full-stack application that uses AI to help doctors generate consultation summaries, next steps, and patient-friendly emails from visit notes.

## Architecture

- **Frontend**: Next.js 15 app with Clerk authentication
- **Backend**: Python FastAPI with OpenAI GPT-5-nano
- **Authentication**: Clerk (JWT Bearer token validation)

## Project Structure

- [frontend/](frontend/README.md) - Next.js web application
- [backend/](backend/README.md) - FastAPI backend service

## Quick Start

```bash
# Start frontend (port 3000)
cd week-1/frontend && npm run dev

# Start backend (port 8000)
cd week-1/backend && uv run python instant.py
```
