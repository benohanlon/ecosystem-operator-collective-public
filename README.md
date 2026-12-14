# The Ecosystem Operator Collective

![Ben O’Hanlon. Growth, developer marketing and ecosystems.](assets/collective-banner.jpg)

An independent consultancy led by Ben O’Hanlon. We help projects grow by working out what their team should own, what it can do with partners, and what others in the ecosystem can learn to run for themselves.

**[Read benohanlon.md](benohanlon.md)** · [Download the Markdown](https://raw.githubusercontent.com/benohanlon/ecosystem-operator-collective-public/main/benohanlon.md) · [Résumé](https://benohanlon.md/resume/)

- [Cases](cases/README.md) · How we’ve approached growth, adoption and distribution.
- [EOS Playbook](eos-playbook/README.md) · How ecosystem capabilities, services and packages fit together.
- [Writing](writing/README.md) · Essays that show how we think.
- [Projects](projects/README.md) · Sovereign Harness and other work in progress.
- [Reading list](lists/README.md) · The books and ideas we return to.

[Get in touch with Ben](https://www.linkedin.com/in/memetics/).

## Maintain the public profile

Edit the adventure opening and waypoint sections in [the agent quickstart](./agent-quickstart.md) and edit Ben’s profile and the longer OODA guidance in `benohanlon.md`. The build copies the opening and waypoints from the guide. Run `node scripts/build-profile.cjs` to sync the downloadable guide, agent index, homepage and adventure page. Run `node scripts/build-profile.cjs --check` before publishing to check both against the Markdown.

Each waypoint has a short source-selection paragraph and a list of linked example questions. The build derives the website’s **Choose a prompt** section and contextual question buttons from those same lists. Keep the questions self-contained and link each to its relevant public source. The reader can ask freely; the waypoints are not a required sequence. The chooser sits beside the opening experience, before the biography. Selecting a question replaces the adventure request with that question and its source in the visible prompt and AI handoff links. The website presents community and case evidence before the engagement/contact section; the downloadable profile retains its section order. It does not send a message or collect the reader’s private context. Without JavaScript, the questions remain ordinary source links.

## Licence

See [LICENSE](LICENSE) for the files covered by MIT and the scope of the grant.

All rights reserved for original writing by Ben O’Hanlon unless an item expressly states a different licence. See the [writing rights notice](writing/README.md#rights).

## Maintain the résumé

Edit the approved wording once in [resume/index.html](resume/index.html). The public page is [benohanlon.md/resume/](https://benohanlon.md/resume/). Its download button links to [resume.pdf](resume.pdf). Both work without a live rendering service. Keep role-specific variants and private recruitment notes outside this site.

Run `node scripts/build-resume.cjs` with Playwright and Chromium, then `python scripts/check-resume.py` with pypdf. The build can use a local Chromium browser via `CHROME_PATH`. Review both A4 pages and a narrow screen before publishing the HTML, styles, local fonts and PDF together. The check compares the words in reading order and link destinations. It cannot confirm how a recruitment platform will populate a form.

The print layout starts the second page at the article marked `new-page`. Revisit that break after substantial edits. Source Sans Pro is distributed with its [font licence](resume/fonts/LICENSE.txt).

## Maintain the recruiter brief

The public recruiter brief lives at [benohanlon.md/brief/](https://benohanlon.md/brief/). Edit `brief/index.html`, then run `node scripts/build-brief.cjs` to generate the matching `brief/brief.md`. Run `node scripts/build-brief.cjs --check` before publishing. The full profile and adventure remain separate.


**Public profile URL — Ben’s correction, 9 December 2026:** the address for public profile links, recruiter copy and AI prompts is always and only **https://benohanlon.md/**. Do not reconstruct a public address from the internal Markdown filename or reuse the direct-file URL in historical drafts. This does not change internal source files or genuine downloadable-artifact routes. The brief generator rejects the stale profile-file URL before generating or checking the brief.
