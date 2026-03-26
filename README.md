# Pin It Now 📍
### URL: http://gopinitnow.com
A live, full-stack AI event discovery platform that centralizes local family-friendly events by location — because finding out what's happening near you shouldn't require checking five different websites.

> **Status: Live and deployed** via Cloudflare + Base44

## The Idea

"Pin It Now" — pin a location on the map, and we surface every relevant local event happening there. Built for parents and caregivers who waste time hunting across fragmented, unreliable sources just to find something to do with their kids on a weekend.

## What It Does

- Users enter a location and browse curated, structured local events
- An AI-powered scraping and crawling pipeline aggregates events from multiple sources automatically
- Each event listing is cleaned, deduplicated, and rewritten into a consistent, readable format using LLM content generation
- An admin dashboard allows internal management of event data and platform health
- Google Analytics tracks user behavior and discovery patterns

## My Role — CTO & Sole Developer

This was a cross-functional team with business, marketing, and operations leads. I was the only technical member.

**What I hand-coded:**
- Admin dashboard (built from scratch)
- Google Analytics integration
- AI keyword handling logic for the scrapers and crawlers
- Prompt engineering for the LLM content generation pipeline (Base44 invokeLLM + OpenAI API)

**What I built with AI-assisted development:**
- Several UI components (developed using Lovable with deliberate prompt engineering and component-level decisions)
- API call structure and integration flows

**What I owned end-to-end:**
- All technical architecture decisions
- Database design and API endpoints
- Scraping pipeline design and validation logic
- Deployment via Cloudflare and Base44

## Tech Stack

| Layer | Technology |
|---|---|
| Frontend | JavaScript, HTML/CSS |
| AI Pipeline | Base44 invokeLLM, OpenAI API |
| Analytics | Google Analytics |
| Deployment | Cloudflare, Base44 |
| Design | Figma |

## Customer Discovery

The product direction was shaped by 30+ customer discovery interviews conducted with the full team. Core finding: parents and caregivers don't lack interest in local events — they lack a single trustworthy place to find them. Fragmented information and outdated listings were the two most cited pain points.

## What I Learned

- How event aggregation platforms handle data at scale — sourcing, deduplication, content normalization
- How web scrapers and AI crawlers work in practice, including keyword tuning to improve signal quality
- How to communicate technical decisions and tradeoffs to a non-technical team
- How to translate customer pain points discovered in interviews directly into product and technical requirements
- End-to-end deployment on Cloudflare and Base44

## Team

| Role | Name |
|---|---|
| CEO | Araceli Daza |
| CTO & Developer | Deetya Reddy Yerradoddi |
