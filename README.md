# Elemewind Study Hub

A lightweight, mobile-friendly static site for university reviewers. The first reviewer is Ethics (GEED 008), including constructed-response practice.

## Structure

- `index.html` — homepage and subject directory.
- `ethics/index.html` — self-contained Ethics reviewer.
- Future subjects: `calculus/`, `mathphy/`, `physics/` (not yet implemented).

## Baseline for new reviewers

1. Create `<subject>/index.html` using the Ethics reviewer as a design and interaction reference.
2. Preserve the shared palette: background #f5f4ee, ink #192c2b, dark header #172a29, accent #166e62, paper #fffefa. Use responsive layouts, keyboard-accessible controls, and a relative link back to `../`.
3. Use course-specific source materials and cite assigned chapters/pages. Do not publish source PDFs or personal files.
4. Include lesson explanations, worked examples, practice and answer reveals, mock exams, and source notes as appropriate to the course. For math and physics, prioritize step-by-step derivations and problem solving rather than copying Ethics-specific question formats.
5. Use a distinct versioned localStorage key for each subject. Keep data client-side, with no accounts, analytics or external API required.
6. Add an active subject card to the homepage only after the reviewer exists. Use relative links so the site also works under a GitHub Pages project path.
7. Test navigation, mobile layout, keyboard operation, progress storage, answer reveal, and reset before publishing.

## Deployment

GitHub Pages: Settings → Pages → Deploy from a branch → main → / (root). On GitHub Free the repository must be public; eligible paid plans can publish from private repositories. Verify the custom domain in your GitHub account, then set the repository Pages custom domain to `elemewind.social` and configure its DNS with the domain provider. Enable HTTPS once GitHub confirms the DNS configuration.

Only original study notes, paraphrases and practice questions should be committed. Reviewers are independent study aids, not official exams.
