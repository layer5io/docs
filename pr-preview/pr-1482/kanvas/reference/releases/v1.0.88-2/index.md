# v1.0.88-2

date: 2026-12-28



## What's New
## 🔤 General
- fix(editor): keep empty-canvas hints hidden until a dock drop lands @yi-nuo426 (#4527)
- fix(editor): bind the cut shortcut and drop unbound hotkeys @yi-nuo426 (#4530)
- fix(kanvas): restore the kanvas.new root redirect and restricted navigator @yi-nuo426 (#4528)
- fix(designer): bypass cached empty pen component answer on retry @yi-nuo426 (#4529)
- fix(designer): stop mouse moves writing actor context and starting timers @aabidsofi19 (#4526)
- fix(renderer): stop resizing the badge overlay on every element add @aabidsofi19 (#4524)
- fix(editor): cap autosave retry backoff at 60s and stop after 10 attempts @aabidsofi19 (#4523)
- fix(editor): make the empty-state selector pure and track dock drags in dragAndDropActor @aabidsofi19 (#4520)
- chore(editor): remove dead feature gates @aabidsofi19 (#4521)
- fix(designer): fail the pen component load when no definition comes back @aabidsofi19 (#4519)
- [Chore]: Update to Sistent v0.25.2 @l5io (#4516)
- feat(github-import): import designs from a GitHub repository @leecalcote (#4514)
- [Chore]: Update to Sistent v0.25.1 @l5io (#4515)
- test(ui): keep the dispatch hook spec off the real curl @leecalcote (#4513)
- chore: narrow the no-AI-attribution guard to git and GitHub text @leecalcote (#4512)
- fix(editor): honor the abort signal in design and resource saves @leecalcote (#4511)
- fix(kanvas): stop the root orchestrator actor when Kanvas unmounts @aabidsofi19 (#4501)
- fix(designer): let penActor recover from a failed pen component fetch @aabidsofi19 (#4499)
- fix(sweettea): cap and delay actor restarts and re-send APP\_MOUNTED after a restart @aabidsofi19 (#4500)
- fix(designer): drop the pending dock-drag add listener when a drag ends without a drop @aabidsofi19 (#4498)
- fix(collab): let initializingSession be cancelled, restarted and timed out @aabidsofi19 (#4497)
- fix(designer): treat failed clone, delete and deploy requests as failures @aabidsofi19 (#4502)
- fix(operator): render selected filters and resource counts in the filter panel @aabidsofi19 (#4460)

## 👨🏽‍💻 Contributors

Thank you to our contributors for making this release possible:
@aabidsofi19, @alexquincy, @carlosriosilva, @github-merge-queue[bot], @hortison, @l5io, @leecalcote, @miacycle, @pontusringblom, @ritzorama and @yi-nuo426

