# City Fit Demo — Milestone 13 Final QA

## Date

2026-08-03 (JST)

## Tested environment

- Local Vite development server on macOS in the Codex in-app Chromium browser
- React 19, TypeScript 6, Vite 8, Tailwind CSS 4
- Desktop rendering reviewed at the browser's 1280 × 720 surface, including the three-card layout as a narrower-desktop check
- Production TypeScript/Vite build
- No permanent automated test script is configured; a temporary SSR logic harness was run against the actual scoring and matching modules and removed afterward

## Tested routes

- `/` redirect
- `/jobs`
- `/city-fit`
- `/questionnaire`
- `/priorities`
- `/city-type`
- `/matching`
- `/results`
- `/trial`
- `/registration`
- `/confirmation`

## Happy-path result

**Passed.** The complete flow was completed through visible UI controls without state editing:

Job Comparison → City Fit Entry → Questionnaire → risk treatment → Priority Confirmation → Personal Constraints → City Type → Matching → Top 3 → card flip → Hidden Risks → source dialog → Trial Day → Registration → Confirmation.

A second run changed Question 4 to `EXCLUDE`, preserved upstream choices, reran matching, and still produced one eligible result for each destination city.

## Verification summary

- Six recruitment-context jobs render with all required fields; zero and one selections disable Continue, while two and three enable it.
- Questionnaire navigation, answer replacement, Question 4 treatment reset, raw scoring, priority defaults, and tie-breaking are deterministic.
- Priority swaps, practical constraints, backward navigation, and state preservation passed.
- Priority bonuses do not mutate raw scores. Exact and fallback City Type mappings passed.
- Matching evaluates 12 combinations for two jobs and two scenarios per city. Salary, rent burden, Housing thresholds, weighted scoring, WARN, EXCLUDE, transportation handling, and city tie ordering passed the logic harness.
- Results contain exactly one ranked Fukuoka, Hiroshima, and Nagasaki card. Cards flip independently and expose three deduplicated risks.
- The source dialog opens, closes, restores trigger focus, and leaves the selected card back visible.
- Trial content, registration reset/preservation, `confirmed_demo`, confirmation details, Back to Top 3, refresh reset, and Restart Demo passed.
- All guarded routes show a fallback instead of false content.

## Bugs found and fixed

1. City Fit Entry no longer named Fukuoka, Hiroshima, and Nagasaki after earlier copy changes. The existing hero copy now restores the required destination context.
2. Matching status and progress animations did not explicitly respect reduced-motion preferences. Reduced-motion transitions now use zero duration.
3. Source-dialog overlay and content animations did not explicitly respect reduced-motion preferences. Motion-reduction utility classes were added.
4. Completed routing left unused placeholder page and navigation files. Both obsolete files were removed.

## Accessibility review

- Native buttons and radio inputs provide keyboard operation and visible focus styles.
- Selected states include text/check indicators rather than color alone.
- Form labels, descriptions, errors, disabled states, heading levels, and confirmation live status were verified.
- Card sides use `aria-hidden` and `inert`; the Trial CTA is unavailable from the front.
- The Radix source dialog traps focus and restored focus to its trigger during rehearsal.
- Card, matching, and dialog motion now respect reduced-motion preferences.
- No clear contrast defect was found in the current neutral theme.

## Responsive and performance review

- The 1280px narrower-desktop view had no visible horizontal overflow; result cards, forms, navigation, long labels, and dialog content remained usable.
- The 1440px target uses the same bounded desktop containers and three-column result breakpoint.
- No browser console errors or warnings occurred during the rehearsal.
- Matching ran once per visit and reset obsolete result, card, Trial, and registration state before reranking.
- React keys were stable and no unnecessary `any`, network, persistence, or duplicate result objects were found.
- Vite reports a non-blocking advisory for the approximately 550 kB minified main bundle. No premature code-splitting change was made for this local demo.

## Validation results

- `npm run build` — passed
- `npm run lint` — passed
- Existing automated tests — none configured
- Temporary deterministic logic harness — passed

## Known limitations

- All product inputs are local mock data.
- Scoring and ranking are deterministic demo logic.
- There is no backend.
- There is no persistent storage.
- Refreshing the application resets the demo.
- No real booking or capacity reservation is created.
- City values are not verified real-world statistics.
- Visual design remains temporary until optional Milestone 14.
- No permanent automated test suite is currently configured.

## Presentation checklist

- [x] Full happy path rehearsed
- [x] WARN and EXCLUDE paths checked
- [x] Direct-access fallbacks checked
- [x] Back/forward state preservation checked
- [x] Source dialog and card state checked
- [x] Trial and registration city switching checked
- [x] Restart Demo and refresh reset checked
- [x] Narrower desktop layout checked
- [x] Console checked
- [x] Production build and lint passed
- [ ] Optional global visual redesign — intentionally not started
