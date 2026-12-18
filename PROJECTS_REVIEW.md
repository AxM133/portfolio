# Projects review

Notes for the site owner. Descriptions were written from each repository's README, `package.json`, source code and commit history. Please read the list "What to check yourself" below.

## Included

Big cards:

| Project | Source | Note |
| --- | --- | --- |
| ClassPulse | README, package.json and commits of the web app and of the VS Code extension | Link to the Marketplace. The GitHub repositories are private, so there is no GitHub link. |
| cybersec.pixel.tj | Your description (no code on GitHub) | Label "Company project". No image. |

Grid, my own ideas first:

| Repository | Label | Image | Demo |
| --- | --- | --- | --- |
| Guess-How-Many---site | none | repo screenshot | yes |
| site-todo | none | repo screenshot | yes |
| Sorting-Visualizer | none | README screenshot | yes |
| pixel-art-maker | none | README screenshot | yes |
| cinezone-react | none | none | yes |

Grid, built from designs and study projects:

| Repository | Label | Image | Demo |
| --- | --- | --- | --- |
| signy | Built from a design | repo screenshot | yes |
| inst-room | Built from a design | none | yes |
| Finsweet-Agency | Study project | none | yes |
| gifts-merch | Study project | none | yes |
| Okey-Post | Study project | none | no |
| Master-Build | Study project | none | yes |
| dust-land | Study project | none | yes |
| food-site | Study project | none | yes |
| feather | Study project | none | no |
| funiro | Study project | none | yes |
| Jawelry-site | Study project | none | yes |

Grid, team projects (the card says what my part was):

| Repository | My part (from commits and the task list in the repo) | Demo |
| --- | --- | --- |
| oneflow | project setup, header, footer, first sections | yes |
| Createx_site | project setup, routing, header, footer, home page, courses page | yes |
| WorkTab | home page, login and sign-up, personal account | yes |

Images are taken only from the repositories (real screenshots of the built projects). Design mockups from `design/` folders were **not** used. Cards without an image are plain text cards.

## Skipped

| Repository | Reason |
| --- | --- |
| calculator-site, pet-project, password-generator, Custom-home-page | Very small, no README, one to five commits. Look like first exercises. |
| web-chat | No README, no demo, cannot confirm that it works. |
| healthy_living_hero, acme_estates | Tiny static pages with almost no description. |
| Social_Link_Profile, Contact-Form-Main, advice-generator | Frontend Mentor style challenges. Borderline: they have demos, but the idea and the design are not mine. Easy to add if you want them. |
| Home-Page (browser extension), meditator (Expo app) | The repositories contain committed `node_modules` / build output. I could not confirm that they work, and there is no demo. Borderline: they may be worth cleaning up and adding. |
| Log-Parser | A Node.js script, not a frontend project. Looks like a test assignment. |
| Clipboard-cpp, Hash-sha1-gui, HashCalculator-sha1, TrashFile | C++ / C# study utilities with IDE folders in the repository. Not relevant for a frontend portfolio. |
| Private repositories | Not public, not included (except ClassPulse, see above). |
| Forks | None found. |
| This portfolio repository | Service repository. |

## What to check yourself

1. **ClassPulse GitHub link.** Both ClassPulse repositories are private, so a link would show "404" to visitors. If you make `class-pulse-exten` public, add `github: '…'` to the card in `src/data/projects.ts`. Do not forget to check the code for secrets first.
2. **ClassPulse facts.** "Used in a real lesson" and "Supabase realtime" come from your own description. The "web dashboard for academy admins" line comes from the extension README and changelog. Check that you want to show it.
3. **Guess the Sum.** The README says it is made for the donation box of alif academy. I wrote "for the donation box" and did not say that it was used in real life. Check the wording, and whether you want the alif academy name there.
4. **"Study project, Alif Academy".** No repository says clearly that it is an Alif Academy course project, so the card label is only "Study project" (or "Built from a design"). If you know which projects belong to the course, change the labels in `src/data/projects.ts`.
5. **Personal projects without a label** (TODO app, Sorting Visualizer, Pixel Art Maker, CineZone). I could not tell from the repositories whether they were your own idea or an exercise. Please check.
6. **Team projects.** "My part" is based on commit authors and the task lists in the READMEs. Please check that it is complete and fair. Teammates are not named on purpose.
7. **Okey-Post, WorkTab descriptions.** Short and general: the repositories have little text about what each page does. Check the lines about "pages with orders and parcels" and "works, orders, profiles, personal account".
8. **Okey-Post and Feather have no demo link** in GitHub. Deploy them if you want a demo button.
9. **Stack tags** come from `package.json`. Check that you can talk about each technology in an interview.
10. **README claims I did not copy.** Some READMEs use strong words ("modern", "neon", "any log size"). The site uses plain facts only.
