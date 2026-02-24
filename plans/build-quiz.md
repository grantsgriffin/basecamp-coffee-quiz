---
planStatus:
  planId: plan-build-coffee-quiz
  title: Build Coffee Personality Quiz
  status: draft
  planType: feature
  priority: high
  owner: grants.griffin
  stakeholders: []
  tags: [quiz, basecamp-coffee, module-2]
  created: "2026-02-22"
  updated: "2026-02-22"
  progress: 0
---

# Build Coffee Personality Quiz

## Overview
Build a fully working "What's Your Coffee Personality?" quiz based on REQUIREMENTS.md.

## What I'll Build

### 1. Main Quiz Page (`app/page.tsx`)
- Welcome screen with "What's Your Coffee Personality?" title
- Basecamp Coffee branding
- "Start Quiz" button to begin

### 2. Quiz Flow (single-page app)
- 5 questions shown one at a time
- Progress bar showing which question you're on
- Click an answer to advance to the next question
- Smooth transitions between questions

### 3. Results Screen
- Shows your top personality match (single recommendation)
- Personality name, coffee recommendation, and tagline
- "Retake Quiz" button

### 4. Quiz Logic
- Each answer maps to one of 4 personalities
- Tally answers across all 5 questions
- Display the personality with the most matches
- If tie, pick the first one matched

### 5. Visual Style — Bold & Dramatic + Coffeehouse Warmth
- **Dark background** (#0a0a0a / deep espresso brown)
- **Warm amber accents** for highlights and hover states
- **Strong typography** using a modern font
- **High contrast** text on dark backgrounds
- **Coffeehouse warmth** via brown tones, warm gradients
- **Clean, modern** card-based layout

## Files to Create/Modify
- `app/page.tsx` — Replace with full quiz application
- `app/globals.css` — Update with custom styles and dark theme
- `app/layout.tsx` — Update metadata (title, description)

## Tech Approach
- All client-side (no server needed for quiz logic)
- React state management for quiz flow
- Tailwind CSS for styling
- Single page — no routing needed
