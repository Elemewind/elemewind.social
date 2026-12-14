# Lorehaven Academy

A menu-driven, pixel-inspired academic RPG and study platform by Elemewind. Hosted on GitHub Pages at elemewind.social. Lorehaven is the provisional platform name; Elemewind is the creator.

## Ethics reviewer

- Six numbered topic areas include nine assigned pre-report lessons, five introductory exercises, 61 core textbook lessons, and three supplementary Des Jardins topics.
- The Study Map groups 75 core concepts into 17 complete lessons across six chapters. Each lesson contains all related sections, interactive activities, deeper explanations, checks and written practice in one page. Existing concept IDs and local progress are retained.
- The 10-minute review adapts to past answers and saves the current stop between visits.
- Memory Quest and Boss Battle provide recall practice. The writing workshop and mock exam use English model answers and self-assessment.
- Reading sources appear in each lesson and in Study → Sources. Des Jardins chapter 4 is the selected Part II chapter.
- Lesson progress, activity choices, written drafts, and preferences are saved locally in the original v2 namespace.
- The Ethics reviewer opens in the image-free Minimal layout by default. Settings controls the Forest/Minimal layout and plain reviewer labels independently. Minimal keeps the lessons and activities and omits the public source list and citations.
- [Ethics Study Guide](ethics/study-guide.html) is the standalone sharing copy. Download the HTML and open it in a browser to study offline.

## Files
- index.html — realm selector
- ethics/index.html — Ethics Quest interface
- ethics/lessons.js — educational content and source references
- ethics/rpg.css — responsive pixel-inspired design (currently also used by homepage)
- ethics/activity-data.js — activity prompts and feedback by lesson ID
- ethics/study-map.js and ethics/study-map.css — consolidated lessons, navigation and comparison case
- ethics/minimal.css — compact sharing layout for the same reviewer
- ethics/pre-report.js — pre-report lessons and activities
- ethics/COVERAGE.md — assigned-reading coverage checklist
- ethics/activities.js and ethics/activities.css — reusable interaction controls and styles
- ethics/rpg.js — navigation, lesson rendering, games, and examinations
- ethics/save.js — local storage for Ethics
- CNAME / .nojekyll — GitHub Pages configuration; preserve these.

## Future architecture
When a second subject is added, extract genuinely shared UI and game logic into core/ and create separate curriculum data and versioned save namespaces for each subject. Mathematics and physics should use derivations, worked problems and appropriate problem-based games, not copy Ethics essays.

Future optional 2D exploration (not implemented): clickable realm map may become a tile-based world with controllable sprite, keyboard and touch movement, NPC interactions and optional quest navigation. Keep direct study access and avoid gating academic content behind gameplay. Add character art, accessible settings, motion controls and save compatibility only after learning content is solid.

## Content and quality
Use assigned textbooks and original paraphrases, cite chapters/sections, distinguish supplementary from confirmed coverage, never publish original PDFs. Model responses are examples, not official marking schemes. Test browser navigation, mobile layout, accessible controls, each game loop, draft persistence, and deployment before claiming full verification.

## Forest interface and artwork
The brown and forest-green pixel art frames Home, Study, Challenge, Progress, and Settings. Pixel artwork lives in `ethics/art/` and is wired through `ethics/art.css`. See `ethics/art/README.md` for replacement dimensions.

## Deeper study and focused navigation
Choose one of six chapters directly, then open a complete theory lesson. All 17 lessons include synthesis and a whole-lesson constructed-response exercise with a worked answer. Existing section activities, notes, IDs and saved progress remain. The standalone study guide has the same updates. This expands existing source-based notes, not an exhaustive new page-by-page textbook audit.

## Visual teaching layer
Every consolidated lesson has an interactive concept diagram, with additional diagrams for important distinctions. Historical public-domain portraits introduce selected philosophers; image credits link to Wikimedia Commons. Portraits are externally hosted (network required), while the diagrams and all learning content work offline. Replace portrait URLs in `ethics/visual-learning.js` if desired. The diagrams are original instructional examples, not textbook figures.

## Readability-first lessons
Each of the 78 existing concepts has a tailored opening intuition and two teaching points. Existing deeper reading is presented as short, spaced reasoning points, not replaced by the simplified explanation. Formal definitions and recap remain available; quick checks and synthesis are expandable. The same 17 consolidated lessons, activities, sources, IDs, drafts and progress remain. The standalone guide includes the same changes.
