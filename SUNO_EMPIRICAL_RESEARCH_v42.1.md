# OMPC v42.1 — SUNO EMPIRICAL RESEARCH REPORT
**Focus:** What actually works in real Suno generations (v4.5 / v5 / v5.5+)  
**Sources priority:** Community experiments (r/SunoAI patterns, advanced-user A/B reports, producer write-ups) > official field limits  
**Scope:** Suno only. No Udio.

---

## 1. Executive Findings

| Finding | Confidence | Model notes |
|--------|------------|-------------|
| Genre (and era/subgenre) should lead Style | HIGH (4–5) | Primacy repeatedly reported across versions |
| 2–4 named instruments > long instrument lists | HIGH | Excess → ignore / drift |
| Vocal gender + 1–2 delivery words strongly steer output | HIGH | breathy / powerful / intimate / raspy |
| Style sweet-spot: high density, not max length | HIGH | Dilution after competing tags |
| [Verse]/[Chorus]/[Bridge] structure tags work | HIGH | Meta guidance; not sung |
| (soft)/(powerful) etc. as section/line cues | MED–HIGH (3–4) | Common practice; not every adjective is equal |
| Specific Maqam name + Oud anchors Arabic better than "Arabic" | HIGH for Oriental intent | Community + specialized guides |
| BPM helps but is not magic; feel words help on newer models | MED (3) | Conditional |
| 15+ tag walls / adjective spam | WEAK / HARMFUL | Prompt dilution |

---

## 2. Style Prompt — Empirical Order

**Recommended compiler order (Suno Stage C):**
1. Genre + subgenre / era / regional identity  
2. Core mood (one clear phrase)  
3. 2–4 instruments  
4. Vocal identity + delivery  
5. Rhythm / tempo feel (BPM optional)  
6. Production texture if non-redundant  
7. Special character only if critical  

**Evidence type:** Repeated community guidance + position-weight reports (front-load genre/mood).

---

## 3. Information Density

- More descriptors ≠ better after identity is set.  
- Redundant mood words and vague "epic/beautiful/professional" dilute signal.  
- Convert vague adjectives to **audible behavior** only when it changes outcome (e.g. powerful → strong chest delivery, sustained high notes — if context supports).  
- Target: **maximum musical control per token**.

---

## 4. Lyrics Control Placement Matrix

| Control | Place | Confidence |
|---------|-------|------------|
| Genre, main instruments, vocal gender, global mood | STYLE | HIGH |
| Section structure | [Verse] [Chorus] … in LYRICS | HIGH |
| Section energy / delivery | Short (cue) after section tag | MED–HIGH |
| Line ad-lib / backing flavor | (parentheses) sparingly | MED |
| BPM / key / long style text | STYLE only — not in lyrics brackets | HIGH |
| Over-tagging (many cues every section) | Avoid | HIGH (causes ignore/drift) |

---

## 5. Structure Tags That Community Actually Uses

Reliable: `[Intro] [Verse] [Verse 1] [Pre-Chorus] [Chorus] [Post-Chorus] [Bridge] [Break] [Outro] [Instrumental]`  
Prefer clean 4–8 section flows. Exotic or overlong tag names are less reliable.

---

## 6. Arabic / Oriental (Suno-specific)

**Works better:**
- Named maqam: Bayati, Hijaz, Rast, Saba, Nahawand, Kurd, Sikah…  
- Oud as primary anchor; then Qanun, Ney, Darbuka, Riq  
- Phrases: maqam melody, quarter-tone ornaments, ornate melisma, tarab  
- English technical terms in Style; Arabic lyrics with full tashkeel when required by ALE  

**Weak:**
- Generic "Arabic music" alone  
- Dumping 6+ Middle-Eastern instrument names  
- Claiming academic meter understanding by the model  

**Diacritics:** Keep full tashkeel in exported Arabic lyrics (OMPC ALE law). Pronunciation improvement is plausible but not universally proven in every generation; still non-negotiable for OMPC integrity.

---

## 7. Conditional Rules (Not Slogans)

```
IF density high AND identity locked
  THEN compress low-priority adjectives

IF instrument list > 4
  THEN keep top 2–4 serving Intent Lock

IF USI vs DETERMINED text conflict
  THEN text wins; USI demoted

IF Suno platform
  THEN apply empirical Style order + density + control matrix
```

---

## 8. Prompt Myths (Do Not Codify as Core)

- "Always write the longest Style possible"  
- "Every performance adjective is equally effective"  
- "Putting everything in brackets increases weight"  
- "Suno fully understands classical Arabic meters as theory"

---

## 9. Integration into OMPC

Injected as **SUNO EMPIRICAL RENDERING INTELLIGENCE** into the runtime constitution (index.html).  
Applies when target platform is `suno_v5_5` or `suno_v6_0`.  
Preserves Intent Lock, Decision Ownership, ALE diacritics, Stage C purity.

---

## 10. Evidence Scoring Used

- 5 = repeated controlled / multi-user patterns  
- 4 = strong repeated community evidence  
- 3 = credible expert/producer observation  
- 2 = isolated experienced-user note  
- 1 = anecdote  
- 0 = unsupported  

Only rules ≥ 3 entered Core Rendering; lower items stay observational.

---

*Research date context: 2026 community + guide corpus. Re-validate after major Suno model shifts.*
