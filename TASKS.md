# City Fit Demo Tasks

---

# ✅ Milestone 1 — Frontend Foundation

## Functional

- [x] Configure Tailwind CSS v4
- [x] Install shadcn/ui
- [x] Install Lucide React
- [x] Install Framer Motion
- [x] Install Zustand
- [x] Create project folder structure
- [x] Replace default Vite page

## Technical

- [x] Build passes
- [x] Lint passes

---

# ✅ Milestone 2 — Application Shell

## Functional

- [x] Create application layout
- [x] Create page routing
- [x] Create progress indicator
- [x] Create navigation flow

## Technical

- [ ] Create page transition system

## UI Review

- [ ] Review overall layout
- [ ] Review spacing
- [ ] Review typography
- [ ] Review navigation
- [ ] Review animations

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 2.5 — User Type and Language

## Functional

- [x] Add User-Type Selection page
- [x] Add Internal User option
- [x] Add External User option
- [x] Store selected user type
- [x] Add internal opportunity context
- [x] Add external job-seeker context
- [x] Add global English/Japanese selector
- [x] Translate all visible interface content
- [x] Preserve language across navigation
- [x] Reset user journey to User-Type Selection

## Technical

- [x] Add type-safe UserType model
- [x] Add type-safe Language model
- [x] Add centralized translation system
- [x] Add localized data fields
- [x] Update protected-route validation
- [x] Update progress behavior
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review User-Type Selection page
- [ ] Review internal/external mode distinction
- [ ] Review Japanese typography
- [ ] Review mobile language selector
- [ ] Review translated text wrapping

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 3 — Mock Job Comparison

## Functional

- [x] Build Job Comparison page
- [x] Display three job cards
- [x] Display company information
- [x] Display city
- [x] Display salary
- [x] Display employment type
- [x] Allow selecting jobs
- [x] Validate minimum selection
- [x] Continue to City Fit Entry

## Technical

- [x] Create reusable JobCard component
- [x] Create Job data model
- [x] Load mock jobs from src/data
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review page layout
- [ ] Review card hierarchy
- [ ] Review spacing
- [ ] Review typography
- [ ] Review interaction
- [ ] Review animations

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 4 — City Fit Entry

## Functional

- [x] Build introduction page
- [x] Display selected jobs
- [x] Explain City Fit
- [x] Continue to Questionnaire

## Technical

- [x] Create reusable Hero component
- [x] Navigation works
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review hero section
- [ ] Review CTA
- [ ] Review visual hierarchy

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 5 — Six-Question Questionnaire

## Functional

- [x] Build question component
- [x] Build answer component
- [x] Display six questions
- [x] Progress indicator
- [x] Previous button
- [x] Next button
- [x] Store answers
- [x] Prevent invalid navigation

## Technical

- [x] Question data model
- [x] Questions stored in src/data
- [x] Zustand state
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review question layout
- [ ] Review answer cards
- [ ] Review spacing
- [ ] Review interaction
- [ ] Review animations

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 6 — Priority Confirmation

## Functional

- [x] Display six dimensions
- [x] Select exactly four
- [x] Validation
- [x] Continue to Personal Constraints

## Technical

- [x] Store priorities
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review selection feedback
- [ ] Review layout
- [ ] Review animations

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 7 — City Type Result

## Functional

- [x] Calculate City Type
- [x] Display City Type
- [x] Display explanation
- [x] Display score breakdown
- [x] Continue

## Technical

- [x] City Type model
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review hierarchy
- [ ] Review readability
- [ ] Review visual emphasis

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 7.5 — Personal Constraints

Purpose:

Collect the user’s practical living limits so the matching engine can evaluate unsuitable scenarios and highlight meaningful trade-offs.

Although this milestone is implemented after the City Type milestone, its screen belongs inside the Priority Confirmation flow before `/city-type`.

## Functional

- [x] Convert Priority Confirmation into a two-step flow
- [x] Keep priority selection as Step 1
- [x] Add Personal Constraints as Step 2
- [x] Add maximum rent-burden selection
- [x] Provide rent-burden options: 25%, 30%, 35%, and 40%
- [x] Add maximum one-way commute selection
- [x] Provide commute options: 30, 45, 60, and 75 minutes
- [x] Add transportation-dependence preference
- [x] Provide `public_transport_preferred` option
- [x] Provide `car_optional` option
- [x] Provide `car_acceptable` option
- [x] Require all three constraints before continuing
- [x] Display clear selected and unselected states
- [x] Preserve constraint values when navigating backward and forward
- [x] Make Step 2 Back return to priority selection
- [x] Make Step 2 Continue navigate to `/city-type`
- [x] Preserve selected jobs, questionnaire answers, risk settings, and priorities

## Technical

- [x] Create type-safe `UserConstraints` model
- [x] Add `maxRentBurdenPercent` state
- [x] Add `maxCommuteMinutes` state
- [x] Add `travelPreference` state
- [x] Add Zustand actions for updating each constraint
- [x] Keep constraint state separate from questionnaire scores
- [x] Extend `/city-type` direct-access validation
- [x] Redirect incomplete users back to `/priorities`
- [x] Preserve existing City Type calculation behavior
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review two-step Priority Confirmation flow
- [ ] Review rent-burden controls
- [ ] Review commute-time controls
- [ ] Review transportation-preference controls
- [ ] Review descriptions and helper text
- [ ] Review selected-state visibility
- [ ] Review validation feedback
- [ ] Review Back and Continue navigation

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 8 — Matching

## Functional

- [x] Matching loading page
- [x] Matching animation
- [x] Calculate ranking
- [x] Navigate to Results

## Technical

- [x] Matching logic
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review loading experience
- [ ] Review animation timing

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 9 — Top 3 Results

## Functional

- [x] Display top three cities
- [x] Display match score
- [x] Display summary
- [x] Select city

## Technical

- [x] Reusable ResultCard
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review cards
- [ ] Review information hierarchy
- [ ] Review interaction

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 10 — City Detail

## Functional

- [x] Card flip
- [x] Hidden Risks
- [x] Sources
- [x] Trial Day CTA

## Technical

- [x] Flip component
- [x] Hidden-risk generation
- [x] Source drawer or dialog
- [x] Card-side Zustand state
- [x] Selected-result navigation state
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review flip animation
- [ ] Review back layout

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 11 — Trial Day

## Functional

- [x] Trial itinerary
- [x] Timeline
- [x] Priority highlights
- [x] Selected-scenario summary
- [x] Trade-off reminders
- [x] Continue to registration

## Technical

- [x] Trial Day data model
- [x] Local Trial Day data
- [x] Priority-specific activity logic
- [x] Trial timeline component
- [x] Trial summary component
- [x] Selected Trial Zustand state
- [x] Direct-access validation
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review storytelling
- [ ] Review timeline

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 12 — Registration

## Functional

- [x] Registration page
- [x] Date selection
- [x] Participant selection
- [x] Nickname or display-name input
- [x] Form validation
- [x] Confirmation page
- [x] Back to Top 3
- [x] Restart Demo

## Technical

- [x] Registration data model
- [x] Registration Zustand state
- [x] Registration state-reset behavior
- [x] Direct-access validation
- [x] Date formatter
- [x] Build passes
- [x] Lint passes

## UI Review

- [ ] Review form
- [ ] Review confirmation

## Design Freeze

- [ ] Freeze
- [x] Temporary

---

# Milestone 13 — Final QA

## Technical

- [x] Build passes
- [x] Lint passes
- [x] Responsive check
- [x] Accessibility review
- [x] Performance review
- [x] Full happy-path check
- [x] Direct-access check
- [x] State-preservation check
- [x] Demo rehearsal

---

# Milestone 14 — Global Visual Redesign (Optional)

Purpose:
Replace the entire visual language without changing routes, business logic, state management, or application flow.

## Global Theme

- [ ] Color palette
- [ ] Typography
- [ ] Spacing
- [ ] Border radius
- [ ] Shadows
- [ ] Icon style

## Components

- [ ] Buttons
- [ ] Cards
- [ ] Forms
- [ ] Progress Indicator
- [ ] Navigation
- [ ] Dialogs
- [ ] Badges

## Pages

- [ ] Job Comparison
- [ ] City Fit Entry
- [ ] Questionnaire
- [ ] Priority Confirmation
- [ ] City Type
- [ ] Matching
- [ ] Results
- [ ] City Detail
- [ ] Trial Day
- [ ] Registration
- [ ] Confirmation

## Motion

- [ ] Page transitions
- [ ] Card transitions
- [ ] Hover effects
- [ ] Loading animations
- [ ] Result animations

## Validation

- [ ] Build passes
- [ ] Lint passes
- [ ] Visual consistency review

## Visual Iteration 14A — Apple-inspired

- [x] Global theme
- [x] Typography
- [x] Spacing
- [x] Border radius
- [x] Shadows
- [x] Buttons
- [x] Cards
- [x] Forms
- [x] Progress indicator
- [x] Navigation
- [x] Dialogs
- [x] Page transitions
- [x] Card transitions
- [x] Loading animations
- [x] All application pages
- [x] Build
- [x] Lint
- [x] Happy-path validation

## Iteration Rule

Milestone 14 may be repeated multiple times.

Each visual iteration must:

- preserve all application logic
- preserve routes and state behavior
- preserve the full happy path
- run build and lint
- receive its own Git commit or branch
- be evaluated against the previous visual version
