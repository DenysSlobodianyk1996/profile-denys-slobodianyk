# UI refresh: cards, home layout, phone navigation

**Status:** implemented on `feat/ui-refresh`, not merged

Design (approved 2026-12-28): https://claude.ai/artifact/SEwxR7skKXWo2pQuDcUM8C (private to the owner)

## Problem Statement

A recruiter opening the site meets a long bio before the name, photo and contacts. Contacts are raw URLs in a loose list. Cards do not stand out, because white panels cover the page background. The Work Timeline repeats a "Projects" heading for every company and runs projects together. On a phone, the icon rail takes 56px of a 390px screen, and the pinned footer always covers 60px. The menu also has an info icon that the owner does not need.

## Solution

White cards on the off-white theme background. The home page opens with photo, name, positions, contacts and key facts; the bio moves to an "About me" card just above the recommendations. Timeline projects are separated and dated. Phones get labelled bottom navigation. The footer scrolls with the page. The info icon is gone.

Already delivered in the first commit of this branch: Skills as cards with no tabs or search, and an English-only site.

## User Stories

1. As a recruiter, I want to see the photo, name and job title first, so that I know at once whose profile this is.
2. As a recruiter, I want LinkedIn, GitHub, Email and Telegram as buttons, so that I can make contact in one click.
3. As a recruiter, I want location, languages, education, contract type and phone together, so that I can check the basics quickly.
4. As a recruiter, I want the bio next to the recommendations, so that I read the story once I am interested.
5. As a recruiter, I want each project separated, with its duration, so that I can scan the work history.
6. As a phone visitor, I want labelled navigation at the bottom, so that I get the full screen width and know where each link goes.
7. As a phone visitor, I want the header title shown in full, so that I know which page I am on.
8. As a visitor, I want the footer to scroll with the page, so that it does not cover content.
9. As a visitor using the dark theme, I want cards to stand out from the page there too.
10. As a keyboard or screen-reader user, I want navigation and contact links to have names, so that I can use them.
11. As the site owner, I want the info icon removed, so that the menu holds only pages.
12. As the site owner, I want the content to stay in the JSON files, so that updates need no component changes.

## Implementation Decisions

- Page containers are transparent, so the theme background shows. Cards get one shared look (flat, thin border, 12px corners) from the Vuetify defaults, not per card.
- The shape of the personal info data does not change, because the SEO build reads it by entry title. The page decides placement: an entry with a link is a contact button; the rest are facts. A small map gives icons, labels and grouping (English and Ukrainian become "Languages"). Phone and email are both: the link is a button (Telegram for the phone), the text a fact. An entry the map does not know is still shown.
- Navigation renders the same navigation items as a rail from the `md` breakpoint up and as bottom navigation below it. Items gain a short label for the bottom bar.
- The footer is part of the page flow, inside the main area.
- The info icon goes together with everything that exists only for it: the panel, its strings, its store field, its service call and its data file.
- The Vue skill card drops "No commercial experience", which its description already says.

## Testing Decisions

- One seam: the built, prerendered site. A good check looks at what a visitor or crawler gets, not at component internals. The repo has no test runner, and this work does not add one.
- `npm run type-check`, `npm run lint` and `npm run build`; prerender fails on console errors and missing data.
- In a browser, on all four pages at 360, 375, 390, 900 and 1280px, light and dark: no sideways scroll, no clipped text, the right navigation for the width, a footer that is not fixed, bio after contacts and before recommendations, and all links intact.

## Out of Scope

- New content or rewording of the bio and project descriptions.
- Changes to SEO copy, routes or JSON-LD.
- Adding a test runner.

## Further Notes

One PR from `feat/ui-refresh`, which also holds the Skills cards and the English-only change.
