# EMPIRICAL SUNO RULEBOOK — OMPC v42.1

Format: RULE | EVIDENCE | CONFIDENCE | MODEL | CONTEXT | LIMITATIONS

---

### R-S01 Front-load genre
**Rule:** Put genre (+ subgenre/era/region) in the first segment of Style.  
**Evidence:** Repeated user reports that early tokens dominate.  
**Confidence:** 4–5  
**Model:** v4.5 / v5 / v5.5  
**Context:** All genres  
**Limitations:** Does not replace need for coherent instrumentation/vocals.

### R-S02 Instrument cap
**Rule:** Prefer 2–4 named instruments in Style.  
**Evidence:** Long lists → partial ignore / muddle.  
**Confidence:** 4  
**Model:** v4.5+  
**Context:** Especially dense fusion and Arabic  
**Limitations:** Orchestral may need slightly more; still prioritize roles.

### R-S03 Vocal delivery pair
**Rule:** Gender + 1–2 delivery descriptors in Style.  
**Evidence:** Strong steering of vocal character in community tests.  
**Confidence:** 4  
**Model:** v4.5+  
**Context:** Vocal tracks  
**Limitations:** Not every adjective is equal; prefer concrete delivery words.

### R-S04 Density over length
**Rule:** Optimize information density; compress after identity is set.  
**Evidence:** Dilution / competing tags degrade adherence.  
**Confidence:** 4  
**Model:** All recent  
**Context:** Style field  
**Limitations:** Newer models allow longer fields; still prefer signal per token.

### R-S05 Structure tags in Lyrics
**Rule:** Use [Verse]/[Chorus]/[Bridge]/… for form; keep 4–8 sections typical.  
**Evidence:** Widespread successful practice.  
**Confidence:** 5  
**Model:** v4+  
**Context:** Structured songs  
**Limitations:** Model may merge/shorten sections; guidance not absolute control.

### R-S06 Performance cue placement
**Rule:** Global → Style; section energy → short (cue) after tag; avoid cue spam.  
**Evidence:** Community templates + over-tag failures.  
**Confidence:** 3–4  
**Model:** v4.5+  
**Context:** Dynamic songs  
**Limitations:** Cue vocabulary is approximate, not a full DAW.

### R-S07 Arabic maqam + Oud anchor
**Rule:** Name specific maqam + Oud (or core instrument) for oriental intent.  
**Evidence:** Specialized Arabic Suno guides + instrument recognition reports.  
**Confidence:** 4  
**Model:** v4.5+  
**Context:** Arabic / tarab / shaabi / classical oriental  
**Limitations:** Microtones approximated; not perfect intonation.

### R-S08 No style walls in lyrics brackets
**Rule:** Do not put long style paragraphs or BPM/key inside [brackets] in Lyrics.  
**Evidence:** Brackets reserved for structure/meta; misuse confuses model.  
**Confidence:** 4  
**Model:** All  
**Context:** Lyrics field  
**Limitations:** Short section modifiers after tags are OK.

### R-S09 Conditional compression
**Rule:** If identity locked and density high, drop low-value adjectives.  
**Evidence:** Dilution pattern across generative systems + Suno user practice.  
**Confidence:** 4  
**Model:** All  
**Context:** Post-decision rendering  
**Limitations:** Never drop DETERMINED text-derived identity.

### R-S10 Exclude Udio rules
**Rule:** This rulebook is Suno-only. No Udio transfer.  
**Evidence:** Task constraint + divergent product behavior.  
**Confidence:** 5  
**Model:** N/A  
**Context:** OMPC platform routing  
**Limitations:** None.
