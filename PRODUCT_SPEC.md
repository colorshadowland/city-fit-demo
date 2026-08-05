# City Fit Demo Product Specification

## Goal

Demonstrate the City Fit decision process.

## Cities

- Fukuoka
- Hiroshima
- Nagasaki

## City Types

- Urban Career Builder
- Balanced Life Explorer
- Peaceful Community Seeker

## User Flow

City Fit begins with an unnumbered User-Type Selection page. The numbered
10-step process starts on Job Comparison.

0. User-Type Selection (unnumbered)
1. Job Comparison
2. City Fit Entry
3. Questionnaire
4. Priority Confirmation
5. City Type
6. Matching
7. City Cards
8. Trial Day
9. Registration
10. Confirmation

## User Types

Users must choose one context before entering the numbered City Fit process.

- Internal User — J-POWER Employee: compares fictional internal roles, salary
  contexts, and possible assignments.
- External User — Job Seeker: compares the existing fictional job-seeker
  opportunities from cities across Japan.

Both user types use the same downstream routes, questionnaire, scoring,
matching, destination cities, Trial Day, registration, and validation logic.
Only the opportunity dataset, contextual labels, and explanatory copy change.
Protected routes show a user-type fallback when no context is selected.

Restart Demo clears the user type and all journey state, returns to
`/user-type`, and preserves the currently selected language.

## Languages

The full visible interface is available in English and Japanese through the
global `EN | 日本語` selector in the application header. English is the default.
The language remains selected across in-memory navigation and may reset after a
page refresh. Changing language does not change selected answers, opportunity
selection, scores, matching ranks, Trial state, or registration state. The HTML
document language attribute follows the selected language.

## Questionnaire

Six questions.

Each answer contributes to one of six dimensions.

The detailed questions are TBD.

## Priority Confirmation

Dimensions

- Housing
- Mobility
- Career
- Daily Life
- Social Fit
- Resilience

Exactly four are selected.

## Matching

Deterministic.

No AI.

No network.

Top three recommendations.

## Trial Day

One itinerary per city.

Mock registration only.
