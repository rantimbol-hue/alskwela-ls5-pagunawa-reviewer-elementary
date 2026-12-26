# ALSKwela A&E 2027 — Elementary LS 5: Pag-unawa sa Sarili at Lipunan

Bank 1.0.2 updates LS5-ELEM-004, LS5-ELEM-035. New attempts use the corrections. Saved attempts retain their original questions and scoring. Original authoring statistics describe the source draft. See bank/manifest.json for the current version and checksum.

Bank 1.1.0 adds approved Set D (LS5-ELEM-091 through LS5-ELEM-120). Its 30 items cover all 21 competencies with eight illustrations. Sets A–C and saved trials are preserved. The offline installer checks Set D before activation.

## Illustrated reviewer v4.2.0

Existing users can reopen the installed reviewer online or refresh its home screen once. Look for **Reviewer sa LS5 v4.2.0** and the offline confirmation. Keep the same browser and site data to preserve saved practice. If an older screen persists, open [the update checker](./verify-update-v3.html) online, select **Check and activate**, then open the reviewer.

This release checks for app updates on launch and reconnect. Use **Tingnan ang mga update** on the home screen to check manually. If **Buksan muli ang reviewer** appears, select it to open the installed update. During a quiz, finish or use **Save & exit** first. The separate question-bank button checks for additional sets.

For future app releases, use a fresh cache name in sw.js and keep VERSION, the index.html appVersion and display labels, the version header in bank/stimulus-figures.js, report-v3-check.json and verify-update-v3.html in sync. The worker checks both the page and illustration versions before replacing the offline copy. Test an upgrade with saved progress and reopen offline before rollout.

## Deploy via GitHub Pages
1. Create a PUBLIC repository, suggested `alskwela-ls5-pagunawa-reviewer-elementary`.
2. Unzip and upload the individual files in this folder DIRECTLY to the repository root. Do not upload the ZIP as the website and do not nest the files.
3. From Settings > Pages, choose Deploy from branch > main > /(root).
4. Open the HTTPS GitHub Pages URL in Android Chrome, not solely in the Glide in-app browser.
5. Refresh while connected; confirm the application reports that offline files are saved.
6. In Chrome's three-dot menu, choose Install app or Add to Home Screen. Some Android devices offer Create shortcut, which may still open offline if caching succeeded.
7. Switch to airplane mode, close and reopen the home-screen reviewer, start a trial, submit an answer and download a PDF.
8. In ALSKwela Glide, link a reviewer card to the GitHub Pages HTTPS URL via Open Link.

**App name:** Elementary ALS A&E Reviewer LS 5 - Pag-unawa sa Sarili at Lipunan
**Home screen:** Elem A&E LS5 Pag-unawa
**Bank:** 120 practice questions, 21 competencies, 4 sets of 30. Difficulty: 9 Easy, 15 Moderate, 6 Challenging per set.
**Trial:** Each random trial retains 4 Sarili, 7 Pamilya, 9 Komunidad, 10 Bansa items and all 21 competencies.
**Offline:** All content is embedded in index.html; service worker caches the complete app without external CDNs.
**Privacy:** Progress is on-device only. Teacher receives a report only if the learner shares it.
**PDF:** Native lightweight PDF export is offered; browser Print / Save as PDF preserves original Filipino typography best.

This material is an **independently authored practice assessment**, not the official A&E test. Subject-matter validation, learner piloting, and Android real-device offline verification remain necessary.
