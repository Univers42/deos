# Provenance

This skill is copied unchanged from the Libraries.dev repository, so that DEOS agents can use it without running the vendor's installer.

| | |
|---|---|
| Source | https://github.com/Jakubantalik/Libraries.dev, folder `skills/libraries-dev/` |
| Commit | `7739409e20f51764041b39c95e1f1abef6610b29` |
| Fetched | 2026-12-02 |
| Licence | MIT, Copyright (c) 2026 Jakub Antalik (`LICENSE` in this folder, copied from the repository root) |
| Checked before vendoring | `SKILL.md` and the border-beam reference were read in full. The other 11 reference files were scanned for links, shell commands and text aimed at agents: links go only to libraries.dev (one APK download for the Magnet Bridge app) and the GitHub repository, and the only commands are package installs plus the Pro skill command the skill leaves to the human. |
| Vendor's own installer | `npx libraries-dev skill` or `npx skills add Jakubantalik/Libraries.dev`. Not used here. The Pro skill (`npx libraries-dev skill --pro`) is paid and is the human's to install. |

## How DEOS uses it

- The `/ui-sources` skill consults it for any AI waiting state, voice, avatar or liquid effect, and applies its placement rules.
- The libraries are React components. On a static site, port the mechanism (`community-sources.md` Recipe 9) and keep the MIT notice.
- The models (Mood recognition, Voice position, Magnetic UI) use a separate Model License and are never committed or shipped commercially without it.

## Update

Re-fetch the folder at a newer commit, read the diff, then update the commit hash and date above.
