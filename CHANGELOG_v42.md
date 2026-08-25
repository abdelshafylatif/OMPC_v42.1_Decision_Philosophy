# OMPC v42.0 — Musical Production Compiler Upgrade

## Focus
Elevate OMPC from prompt-template generator to a true **Musical Production Compiler** that:
- Builds an internal Musical Intermediate Representation (MIR)
- Locks Intent from the poetic text (Intent Lock)
- Enforces Decision Ownership (text DETERMINED > KB RECOMMENDED > USI OPTIONAL)
- Resolves conflicts deterministically
- Produces coherent, platform-ready Style + Lyrics for Suno and other targets

## Changes

### Server (`server.ts`)
- Model upgraded to `gemini-3.7-flash` (stronger multi-step / agentic reasoning)
- Creativity maps to temperature (strict 0.2 / balanced 0.4 / high 0.65)
- `maxOutputTokens: 8192`
- Health endpoint `GET /api/health`
- Clearer rate-limit / error surfacing
- Accepts `creativity` from client

### Compiler Core (system prompt + runtime contract)
- New **Musical Intermediate Representation (MIR)** contract that must be built before any export
- Explicit **Intent Lock** and **Decision Ownership Matrix**
- Strengthened Arabic maqam / iqa' guidance linked to emotion families
- Poetry → Song Structure mapping rules (refrain → chorus, climax → bridge, etc.)
- Vocal Design & Arrangement principles for oriental music
- Suno / platform style-prompt optimization guidance (concrete, generator-friendly language)
- Conflict Resolution: text always wins over USI
- Stronger diacritics and template fidelity rules

### Client
- Robust Stage-C parser (handles missing headers, varied whitespace)
- Automatic retry (up to 2 attempts) on 429 / 5xx / empty responses
- Passes creativity to server for temperature control
- Lightweight quality gate: warns on incomplete style or Arabic lyrics missing tashkeel
- Stepper animation cleaned up
- Version badge and metadata → v42.0

## What was preserved
- Full multi-platform support (Suno 5.5/6.0, MusicAI, MusicCreator, SongGenerator)
- Stage A / B / C debug model
- USI integration rules (never override DETERMINED)
- All existing UI and export formats
- Zero-friction copy-paste export philosophy

## How to verify
1. `npm install`
2. Set `GEMINI_API_KEY` in `.env.local` or environment
3. `npm run dev`
4. Paste Arabic or English poem → select Suno → COMPILE
5. Expect coherent STYLE + fully diacritized LYRICS ready to paste

