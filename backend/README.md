# Backend - FastAPI Consultation Service

Python FastAPI backend that uses OpenAI to generate consultation summaries.

## What It Does

- Receives visit data (patient name, date, doctor notes)
- Authenticates requests via Clerk JWT Bearer token
- Uses OpenAI GPT-5-nano to generate:
  - Summary of visit for doctor's records
  - Next steps for the doctor
  - Draft email to patient (patient-friendly language)
- Streams responses back to the frontend

## Development

```bash
cd week-1/backend

# Create and activate virtual environment
uv venv
source .venv/bin/activate

# Install dependencies
uv sync

# Start server
uv run python instant.py
```

Server runs on http://localhost:8000

## API Endpoint

`POST /api` - Generate consultation summary

Request body:
```json
{
  "patient_name": "string",
  "date_of_visit": "string",
  "notes": "string"
}
```

Requires `Authorization: Bearer <clerk-token>` header.

## Environment Variables

Required in `.env`:
- `OPENAI_API_KEY`
- `CLERK_JWKS_URL`

## Build for Production

```bash
uv build
uv run --no-cache-dir python instant.py
```

Or deploy as Docker container.
