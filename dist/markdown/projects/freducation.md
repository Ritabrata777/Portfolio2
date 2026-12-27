# Freducation

Upload regional study PDFs, links, images, MCQs, or videos, enrich metadata with Gemini, moderate submissions, and serve a personalized learning feed.

[GitHub](https://github.com/Ritabrata777/Freducation)

## Problem

Useful regional study notes, solved papers, and MCQ sets often stay buried inside chat groups where they cannot be searched, tagged, or moderated for quality.

Students and volunteer educators who need a structured, searchable community library with lightweight curation.

## What I built

A moderated community learning platform with AI-assisted tagging and a subject-personalized discovery feed.

- Multi-format upload workflow supporting PDFs, links, images, MCQs, and videos.
- Gemini metadata enrichment generating titles, subject tags, and summaries automatically on upload.
- Moderation queue allowing reviewers to approve submissions before they enter the public feed.
- Subject-following, personalized feed, and search backed by row-level security.

## Architecture & implementation

- **App Framework** · TanStack Start v1 with React 19, Vite 7, TypeScript, Tailwind CSS v4, and Radix UI primitives.
- **Backend & Access** · Supabase Postgres, Auth, and Storage handle files and user sessions with row-level security (RLS) enforcing moderation and visibility boundaries.
- **AI Enrichment** · Gemini API extracts structured titles, subjects, tags, and concise summaries from submitted materials.

## Challenges & tradeoffs

- **Spam/low-quality uploads vs. frictionless sharing** · Allowing unmoderated public posts degrades search relevance, while manual tagging slows contributors down; Gemini auto-fills metadata at upload time while an RLS-backed moderation queue gates public visibility.
- **Multi-format indexing** · Normalizing PDFs, links, MCQs, and videos under one unified metadata schema keeps search and subject feeds consistent across resource types.

## Stack

- **Frontend** · TanStack Start v1, React 19, Vite 7, TypeScript, Tailwind CSS v4, Radix UI
- **Backend & Auth** · Supabase (Postgres, RLS, Auth, Storage)
- **AI** · Gemini API
