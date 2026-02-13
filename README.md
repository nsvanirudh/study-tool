# Project Isaac

A personal research assistant tool to help you understand and remember ML research papers.

## Features

- **PDF Ingestion**: Upload research papers.
- **Concept Extraction**: Automatically extracts key concepts and relations using LLMs.
- **Knowledge Graph**: Visualizes connections between concepts.
- **Spaced Repetition**: Generates flashcards for review.

## Tech Stack

- **Frontend**: Next.js, React Flow / Force Graph, Tailwind CSS.
- **Backend**: FastAPI, Python, NetworkX.
- **AI**: LLM integration for extraction.

## Setup

### Backend

1. `cd backend`
2. `pip install -r requirements.txt`
3. `uvicorn main:app --reload`

### Frontend

1. `cd frontend`
2. `npm install`
3. `npm run dev`
