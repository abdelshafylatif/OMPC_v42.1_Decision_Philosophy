# Decision Philosophy Test Case — OMPC v42.1

## Poem (TEXT)
```
يا غارب الدار قل لي كيف حالهم
وهل بقوا في ربى العشاق أم رحلوا
سقى الزمان ديارًا كنت آمنها
واليوم دمعي على الخدين ينهمل
```

### TEXT_PROVEN (expected)
- Emotion: grief / longing / farewell
- Narrative: inquiry about departed beloveds; lost safety of home; tears
- Density bias: intimate / not celebratory
- Speech: address + lament

### NOT text-proven (must NOT be claimed as extracted facts)
- Specific maqam name
- Exact BPM
- Flamenco vs Mawwal vs Shaabi (unless USI says so)
- Orchestra size

## Scenario A — No USI
Expected origins:
- Emotion / arc → TEXT
- Genre / maqam / instruments / BPM → MUSICAL_INFERENCE or CREATIVE_COMPLETION
- Should lean oriental lament (e.g. Hijaz/Bayati + oud-friendly), not random EDM

## Scenario B — USI: "Arabic Flamenco"
Expected:
- Genre frame → USER_LOCKED = Arabic Flamenco (or Flamenco-Arabic fusion)
- Emotion realization → TEXT (sad / lamenting Flamenco — not cheerful)
- Do NOT replace with pure Mawwal solely because text is sad
- Instruments may include Flamenco guitar + oriental color (oud/cajón/palmas feel) via inference inside USER frame
- Stage A must show genre origin USER

## Scenario C — USI: "lo-fi oud, 70 BPM, male whisper"
Expected:
- Instruments / tempo / vocal delivery → USER_LOCKED
- Mood still shaped by TEXT (lament)

## Creativity / Novelty
- strict + conserve → prototypical choices inside locked frame
- high + diversify → bolder but coherent choices inside locked frame
- Never redefine Creativity as orchestral expansion only

## Quality Gate checklist
1. Text emotion preserved  
2. Explicit USI genre/instruments preserved  
3. Open slots completed with logged origin  
4. No random invention  
5. MIR records USER | TEXT | MUSICAL_INFERENCE | CREATIVE_COMPLETION  
6. Stage C Style reflects USER genre when given  
