# Replaceable artwork

Change the paths in [art.css](../art.css) to use your own PNG, WebP, or SVG art. Pixelated scaling is enabled. Keep the library banner focal point near the center for mobile cropping.

| Active asset | Suggested size |
| --- | --- |
| library-day.webp | 3:1 light-mode banner |
| library-night.webp | 3:1 dark-mode banner |
| temple.webp | 64 × 40 thumbnail |
| book-pixel.png | 40 × 40 transparent |
| swords-pixel.png | 40 × 40 transparent |
| owl-pixel.png | 44 × 44 transparent |
| guardian-pixel.png | 44 × 44 transparent |
| village-pixel.png | 48 × 46 transparent |
| creek-pixel.png | 48 × 46 transparent |
| trees-pixel.png | 48 × 46 transparent |
| study-route.webp | 160 × 480 illustrated route |
| study-symbols.png | 160 × 160 atlas of five-by-five 32 px cells |

The small PNG sprites were made with built-in ImageGen from two transparent sprite sheets, then cropped and packaged at their native display sizes. The forest lesson uses separate sprites so each ethical perspective can highlight different parts of the landscape. The original SVG illustrations are available as alternatives.

The day and night banners use the original `library.webp` as their ImageGen reference. They depict the same library, with sunbeams in light mode and moonlight and lantern light in dark mode.

The route and theory atlas are wired through [study-map.css](../study-map.css). Keep the five-column and five-row atlas layout when swapping theory icons. The forest path, atlas, and slate owl use the original library banner as their ImageGen style reference.
