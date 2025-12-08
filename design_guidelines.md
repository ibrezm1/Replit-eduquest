# Educational Platform MVP - Design Guidelines

## Design Approach

**Reference-Based Approach:** Drawing inspiration from Duolingo (gamification excellence), Khan Academy Kids (child-friendly learning), and ABCmouse (engaging educational interfaces). The platform balances playful engagement for children with clean, functional interfaces for adult users.

**Core Principle:** Create two distinct design languages that coexist harmoniously—one joyful and animated for children, one clean and professional for adults/moderators.

---

## Typography System

**Child-Facing Interfaces:**
- Headlines: Round, friendly sans-serif (e.g., Nunito, Quicksand) - Bold weights, larger sizes (text-2xl to text-4xl)
- Body text: High-legibility sans-serif - Regular weight, generous line-height (1.6-1.8)
- Interactive elements: Medium to Bold weights for clarity

**Adult/Moderator Interfaces:**
- Headers: Clean sans-serif (e.g., Inter, DM Sans) - Semibold for headings
- Body text: Regular weight, professional tone
- Data/metrics: Tabular numbers for alignment

---

## Layout & Spacing System

**Spacing Primitives:** Tailwind units of 2, 4, 6, 8, 12, and 16 for consistent rhythm
- Small gaps: gap-2, gap-4 (cards, buttons)
- Section padding: p-6, p-8, p-12 (mobile to desktop)
- Component spacing: mb-6, mb-8, mb-12
- Container max-width: max-w-7xl for main content, max-w-4xl for focused flows

**Grid Systems:**
- Country/Board Selection: 2-4 column grid (grid-cols-1 md:grid-cols-2 lg:grid-cols-4)
- Subject Browser: 3-column grid on desktop, single column mobile
- Leaderboard: Single column list with generous spacing
- Content Suggestions: 2-column layout (pending/approved)

---

## Component Library

### Child-Focused Components

**Country/Board Selection Cards:**
- Large clickable cards (min-h-48) with flag illustrations and bold text
- Rounded corners (rounded-2xl), shadow on hover
- Icons from Heroicons (outline style)

**Video Player Interface:**
- Full-width embedded player (aspect-ratio-16/9)
- Large, friendly control buttons below player
- Progress indicator with playful design (star-filled track)

**Quiz/Problem Interface:**
- Large answer cards with generous padding (p-6)
- Visual feedback animations (no color mentioned, use scale/bounce)
- "Submit Answer" button: Extra large (text-xl, px-12, py-4)

**Points & Rewards Display:**
- Circular badges/medallions (w-24 h-24 to w-32 h-32)
- Animated progress rings around points display
- Achievement cards with icon, title, description layout

**Leaderboard:**
- Avatar circles (w-16 h-16)
- Alternating row treatment for visual rhythm
- Large point displays (text-2xl, font-bold)

### Adult/Moderator Components

**Rating Interface:**
- 5-star rating system with star icons (w-8 h-8, clickable)
- Comment textarea with character count
- Clean form layouts with labels above inputs

**Content Suggestion Form:**
- Structured fields: YouTube URL input, topic dropdown, grade level selector
- Preview card showing suggested content
- Submit button: Standard size (px-8, py-3)

**Moderator Dashboard:**
- Table view for pending content with action buttons
- Three-column layout: Thumbnail | Details | Actions
- Approve/Reject buttons in button group

---

## Navigation Structure

**Child Interface:**
- Bottom navigation bar (fixed) with 4 large icons: Home, Learn, Rewards, Profile
- Icon size: w-8 h-8
- Active state indicated by position/scale

**Adult Interface:**
- Top navigation bar with text links and user menu
- Secondary sidebar for moderators with approval queue count badges

---

## Page-Specific Layouts

**Landing/Home (Children):**
- No traditional hero section
- Immediate grid of subject cards with mascot illustrations
- "Continue Learning" section with last-watched video card
- Daily challenge banner (full-width, rounded-xl)

**Curriculum Browser:**
- Left sidebar: Subject filter (sticky position)
- Main content: Video card grid (3 columns desktop)
- Each card: Thumbnail, title, duration, points earned indicator

**Quiz Page:**
- Centered layout (max-w-3xl)
- Question card at top (p-8, rounded-2xl)
- Answer options grid below (2 columns for multiple choice)
- Progress indicator: "Question 3 of 5" with progress bar

**Adult Dashboard:**
- Three-column metrics cards at top: Total Videos Rated | Suggestions Submitted | Community Impact Score
- Content tabs: Browse All | Your Ratings | Suggest New
- Table with sorting and filtering

---

## Images

**Mascot Character:** Friendly animal mascot appears throughout child interface as guide (e.g., corner of quiz pages, celebrating achievements). Illustrated style, simple shapes.

**Subject Illustrations:** Each subject gets custom illustration (Math: numbers/shapes, Science: microscope/planets, Language: books/letters). Used on curriculum cards.

**Achievement Badges:** Icon-based badge designs for milestones (10 videos watched, first perfect quiz, etc.)

**No large hero images** - This platform prioritizes immediate engagement over marketing-style hero sections.

---

## Accessibility & Interactions

- Minimum touch target: 44x44px for all child-facing buttons
- Focus states: Clear outline treatment on all interactive elements
- Animations: Subtle scale/bounce on button press, celebration animations for achievements (confetti, star bursts)
- Font size minimums: 18px base for child interfaces, 16px for adult
- Contrast: High contrast text for readability (handled via color implementation later)

---

## Icons

**Library:** Heroicons via CDN (outline style for navigation, solid for active states)
- Subject icons: academic-cap, beaker, book-open, calculator
- UI icons: star, trophy, check-circle, x-circle
- Navigation: home, play, gift, user