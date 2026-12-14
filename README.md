# Lorehaven Academy

A menu-driven, pixel-inspired academic RPG and study platform by Elemewind. Hosted on GitHub Pages at elemewind.social. Lorehaven is the provisional platform name; Elemewind is the creator.

## Current version: 2.1 — Forest Study
- Five realms corresponding to the assigned reporting groups.
- 64 study topics (60 assigned-reading topics, four supplementary Des Jardins Part II topics).
- Guided discovery, scenario analysis, recall, written practice and chapter-specific source references.
- Boss Battle (multiple-choice concept recognition), Memory Quest (matching), flashcards (under Study), mock examination and weak-topic practice.
- Optional XP, local progress, written drafts, self-assessment, light/dark mode. No automated essay grading or online account.
- Old class reviewer excluded; pre-report coverage unconfirmed.
- No controllable character or world exploration in v2.0.

## Files
- index.html — realm selector
- ethics/index.html — Ethics Quest interface
- ethics/lessons.js — educational content and source references
- ethics/rpg.css — responsive pixel-inspired design (currently also used by homepage)
- ethics/rpg.js — navigation, lessons, minigames, and local save logic
- CNAME / .nojekyll — GitHub Pages configuration; preserve these.

## Future architecture
When a second subject is added, extract genuinely shared UI and game logic into core/ and create separate curriculum data and versioned save namespaces for each subject. Mathematics and physics should use derivations, worked problems and appropriate problem-based games, not copy Ethics essays.

Future optional 2D exploration (not implemented): clickable realm map may become a tile-based world with controllable sprite, keyboard and touch movement, NPC interactions and optional quest navigation. Keep direct study access and avoid gating academic content behind gameplay. Add character art, accessible settings, motion controls and save compatibility only after learning content is solid.

## Content and quality
Use assigned textbooks and original paraphrases, cite chapters/sections, distinguish supplementary from confirmed coverage, never publish original PDFs. Model responses are examples, not official marking schemes. Test browser navigation, mobile layout, accessible controls, each game loop, draft persistence, and deployment before claiming full verification.

## Forest interface and artwork
The selected brown/forest pixel reference guides the three-column desktop layout, Home / Study / Challenge / Progress / Settings navigation and two primary games. Temporary original pixel SVGs are separate in `ethics/art/`. Change `ethics/art.css` to use your own PNG/WebP/SVG artwork; see `ethics/art/README.md` for dimensions. Curriculum and local save namespace are unchanged.

## v2.3 — Learn from zero
Five fundamentals-first introductions and concrete interactive choices, explanatory feedback and memory hooks across all 64 existing topics. No flashcard menu; Study focuses on understanding, Challenge retains the two games, and written practice uses self-assessment. Large, high-contrast reading layout hides the redundant progress sidebar on lesson screens. Existing local save namespace and topic IDs retained. Earlier pre-report coverage remains unconfirmed.
