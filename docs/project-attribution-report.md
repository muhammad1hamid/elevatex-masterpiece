# ElevateX project attribution and discoverability report

Reviewed 14 December 2026 against `main` at `a69a85e` and the public pages cited below. Release status should be confirmed from Git history and the hosting dashboard after publication.

## Decision and evidence

| Question                                  | Status                  | Finding                                                                                                                                                                                                                                          |
| ----------------------------------------- | ----------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Project identity                          | VERIFIED                | ElevateX is an operating agency website offering Web Development, AI Automation, AI Chatbots and Landing Pages at `https://elevatexlab.org/`. It is not a fictional concept site.                                                                |
| Classification                            | VERIFIED                | First-party agency website; closest supplied category is Type B, actual business website. Three Work entries are separately labelled concept projects.                                                                                           |
| Founder identity                          | VERIFIED                | The existing About page names Hamid as founder. [Muhammad Hamid's public About page](https://itshamid.com/about/) gives his full name, describes him as an independent developer and ElevateX founder, and links back to the agency site.        |
| Domain ownership / white-label terms      | NOT VERIFIED            | The public pages and repository access do not independently prove legal ownership, contractual permissions or the absence of every contributor. The owner supplied the implementation request for this first-party site.                         |
| Entire-site design and development credit | OWNER APPROVAL REQUIRED | Git history shows the `muhammad1hamid` account authored recent commits, but it does not establish personal sole authorship of the whole design, content and implementation. No such claim was added.                                             |
| Factual founder portfolio reference       | IMPLEMENTED             | One sentence in the existing About founder section links to `https://itshamid.com/` as Muhammad Hamid's independent developer portfolio. The anchor is descriptive and uses `rel="nofollow"`. No sitewide or keyword-focused backlink was added. |
| New project-information page              | NOT APPLICABLE          | The existing About page already explains the founder, methods, evidence and work. A new attribution page would duplicate it.                                                                                                                     |

The new statement is limited to the verified relationship and does not present Muhammad Hamid as owner or publisher of unrelated concept brands. No role, credential, client outcome or geographic office was invented. The portfolio link is not an endorsement from an independent third party and is not counted as an acquired backlink.

| Attribution detail         | Decision                                                                                                                                               |
| -------------------------- | ------------------------------------------------------------------------------------------------------------------------------------------------------ |
| Approval status            | IMPLEMENTED for the factual founder portfolio reference requested by the owner; broader sitewide design/development credit requires role confirmation. |
| Placement                  | Existing `/about/` founder biography, once.                                                                                                            |
| Destination                | `https://itshamid.com/`                                                                                                                                |
| Anchor                     | “Muhammad Hamid's independent developer portfolio”                                                                                                     |
| Link qualification         | `rel="nofollow"`                                                                                                                                       |
| New or updated public page | Existing About page updated; no public route added.                                                                                                    |
| Metadata change            | None to title, description, canonical, robots, Open Graph or social image.                                                                             |

## Implementation

- `src/data/founder.ts` centralizes the verified full name and portfolio URL while retaining the existing visible short name and role.
- `src/components/about/AboutFounder.astro` places one natural reference in the founder biography; the footer and primary navigation remain unchanged.
- `src/styles/about.css` styles the link with the established gold tone, underline and keyboard focus.
- `src/utils/structured-data.ts` uses the full verified name for the existing founder relationship and Person node. The Person node references the public professional portfolio with `sameAs`; the Organization remains ElevateX and has its own canonical website.
- `tests/about.spec.ts` checks the visible link, its qualification and the same Person/Organization identity. No new route, tracking event, script or package was added.
- `scripts/check-publication-build.mjs` checks the same identity in the production candidate without weakening its sitemap, draft or preview assertions.
- `docs/portfolio-integration.md` records the facts and limitations for a future portfolio case study.

## Search and publication audit

| Area                                            | Status             | Finding                                                                                                                                                                                   |
| ----------------------------------------------- | ------------------ | ----------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| Canonical origin                                | VERIFIED in source | `src/data/site.ts` uses `https://elevatexlab.org`. This was not changed to the portfolio domain.                                                                                          |
| About metadata                                  | VERIFIED in source | Existing unique title, description, social image and one H1 remain. The attribution line does not change commercial homepage intent.                                                      |
| Indexing control                                | VERIFIED in source | Production About is indexable in the route registry. Preview pages retain their separate noindex rule. This change does not make a private page public.                                   |
| Robots                                          | VERIFIED in source | Production discovery is allowed; OAI-SearchBot is explicitly allowed, while GPTBot remains under the documented owner policy. No crawler settings changed.                                |
| Sitemap                                         | VERIFIED in source | Production sitemap uses the agency's own canonical pages and editorial dates. The external portfolio URL is not inserted.                                                                 |
| Structured data                                 | IMPLEMENTED        | Existing Organization and Person IDs stay stable. The full name and professional profile agree with visible About content. No rating, client, address or SoftwareApplication claim added. |
| Analytics and forms                             | VERIFIED unchanged | No new event or tracking installation. Existing consent and Contact delivery code were not edited.                                                                                        |
| External portfolio                              | VERIFIED publicly  | `https://itshamid.com/about/` identifies Muhammad Hamid as ElevateX founder and links to the official agency website. Its own repository was not touched.                                 |
| Actual Google/Bing indexing, DR/AR or referrals | NOT VERIFIED       | No authenticated owner dashboard, search result sample or backlink metric was used. A valid public page or link alone cannot establish these outcomes.                                    |

The public [ElevateX About page](https://elevatexlab.org/about/) and [Hamid About page](https://itshamid.com/about/) were reviewed on 14 December 2026. The first-party site already exposes real HTML and distinguishes its concept work. The portfolio's ElevateX reference is an existing public relationship, not a new independent citation.

A direct public HTTP check on 14 December returned 200 for the canonical Home, About, Contact, robots and sitemap, plus the portfolio Home and About. The three sampled ElevateX HTML pages each had one H1, the expected HTTPS non-www canonical and an `index, follow` directive. The sitemap advertised 16 URLs; this run did not fetch every sitemap destination. The same check returned **200 for `http://elevatexlab.org/`** rather than a permanent HTTPS redirect, and **522 for `https://www.elevatexlab.org/`**. These are existing edge/hostname issues; the local attribution edit cannot correct them. The recorded response summary is in the ignored local file `artifacts/attribution-2026-12-14/live-check.json`.

## Release and owner checks

1. Review that the short factual founder reference and `nofollow` relationship are acceptable. If a broader personal design/development credit is desired, confirm the exact role and any other contributors first.
2. Review the commit and test results. The owner separately authorized a push to `main` on 14 December 2026; any independent deployment or production configuration change still requires its own review.
3. After an authorized release, load `/about/` at the canonical HTTPS hostname on desktop and mobile. Confirm one visible portfolio link, a working destination, readable focus and the correct person/organization JSON-LD.
4. Confirm `/about/` remains 200/indexable and is present only under the ElevateX origin in the production sitemap. Preview output stays noindex.
5. Use owner-controlled Google Search Console and Bing Webmaster Tools to assess actual indexing. Record observed dates and exact URLs; do not repeatedly submit indexing requests or assume a sitemap guarantees inclusion.
6. If the owner later updates the genuine ElevateX entry on `itshamid.com`, use the integration record and describe the contributor role accurately. Compare actual referral traffic with the site's privacy choices; do not treat outbound clicks as leads.

## Test record

| Check                                                                               | Result                                                                                                                                                                                                                     |
| ----------------------------------------------------------------------------------- | -------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------------- |
| `npm run check`                                                                     | Passed: 283 Astro/TypeScript files, 0 errors, 0 warnings, 0 hints.                                                                                                                                                         |
| `npm run lint`                                                                      | Passed.                                                                                                                                                                                                                    |
| Targeted Prettier check and `git diff --check`                                      | Passed for all changed source, test and report files.                                                                                                                                                                      |
| `npm run build`                                                                     | Passed: 21 pages in the ordinary local preview build. It generated preview noindex headers.                                                                                                                                |
| `npm run test:publication`                                                          | Passed after updating the founder-name assertion: production candidate, approved routes, draft/scheduled exclusion, sitemap and robots checks.                                                                             |
| `PLAYWRIGHT_CHANNEL=chrome npx playwright test tests/about.spec.ts --reporter=line` | Passed: 24 browser tests, including 13 responsive sizes, keyboard/accessibility, reduced motion, no JavaScript, 200% text, links and motion.                                                                               |
| First unconfigured Playwright attempt                                               | Could not launch its missing bundled Chromium, so all 24 cases failed before page execution. Re-ran the full suite successfully with the already installed Chrome. This was an environment issue, not a code-test failure. |

No independent production deployment, screen-reader/physical-device test, authenticated search dashboard review or post-release indexing verification was performed in this local session. Remaining live indexing/authority metrics require owner-side evidence. The unrelated `www`/HTTP host findings and previously reported wider cross-browser failures still need their own release review.
