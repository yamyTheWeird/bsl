# BSL from Zero: phone workbook

The phone version of the *BSL from Zero* PDF: the same 16 weeks, 112 days, 1,239 signs and 4 checkpoints, on the same day numbers. It's a plain static website with no server, no accounts and no tracking. Your progress is saved only in your phone's browser.

## Put it online with GitHub Pages (about 10 minutes, free)

1. Sign in at github.com and create a **New repository**, for example `bsl-workbook`. Make it **Public**. On a free account, GitHub Pages only serves public repositories (see "Privacy" below).
2. In the new repo, click **Add file → Upload files**. Drag in **every file in this folder** (index.html, app.js, app.css, data.js, content.js, sw.js, manifest.webmanifest, icon-192.png, icon-512.png, README.md). Click **Commit changes**.
3. Go to **Settings → Pages**. Under *Build and deployment*, set Source to **Deploy from a branch**, Branch to **main** and the folder to **/ (root)**. Click **Save**.
4. After a minute or two the page shows your address, something like `https://yourname.github.io/bsl-workbook/`.
5. Open that address in **Chrome on your phone**. Open the ⋮ menu, then choose **Add to Home screen** (or **Install app**). It then opens full-screen like an app and works offline.

## Privacy

- **Your progress is private.** Ticks, scores and the gap list never leave your phone. The site has no server to send them to.
- **The site's content is public at its address.** That's the workbook text, the same as the PDF. The address isn't listed anywhere, and the page tells search engines not to index it. But anyone who has the link can open it, and the content includes a few personal touches, such as your name in the fingerspelling test words.
- **If you want the content private too,** use a private GitHub repo with Cloudflare Pages (free, and it can deploy private repos). Or use Netlify: on a PC, drag this folder onto app.netlify.com/drop. Either way your progress stays on the phone.

## Backups (important)

Because your progress lives in one browser on one phone, clearing Chrome's data or changing phones would wipe it. In the app, go to **Backup → Export backup file** every week or so, and keep the file somewhere safe. **Import backup** restores it. The home screen reminds you if it's been more than 7 days.

## Updating the app

If you change any file, open `sw.js`, change `VERSION` (for example `bsl-v1` to `bsl-v2`) and upload again. Phones pick up the new version the next time the app is opened online, sometimes on the second open. Your progress is kept, because updates don't touch it.

## What's different from the PDF

The content, day numbers, signs, sentences, questions, answers and the review selections (which old signs and questions come back on which day) are **identical** to the PDF. Same Day 23 on both. These things work differently:

1. **Confirm, don't prove.** Answer lines, 'evidence' columns and reflection lines became tick boxes. The only typing is optional: gap-list items, a BSL Zone programme name and optional scores.
2. **Quizzes are reveal and self-mark.** You read the question, answer it in your head or sign it, tap **Show answer**, then mark ✓ or ✗. For 'write the gloss' items you sign the sentence, then reveal the model gloss. That's how it quizzes without pictures: it never needs to show a sign, because you produce the sign and then check yourself against the written gloss and the dictionary link.
3. **Flashcards for anything that tests recall.** Spaced review, the weekly retest (72-ish signs, with misses coming round once more) and the checkpoint audits are flashcards: English meaning on the front, gloss on the back with SignBSL and SignBank links. You sign each one before flipping it. Missed cards can go straight to the gap list. The PDF's 'recalled next day' column is filled in automatically by the next lesson's cards.
4. **The answer key is built in,** behind each question's reveal button, rather than in a separate appendix.
5. **Logs fill themselves.** The progress dashboard and fingerspelling logs build themselves from your review days. Timed tests use a built-in stopwatch.
6. **Navigation is never locked.** Forward and back buttons always work. If earlier pages aren't marked complete, a thin banner says so at the top. You can tap it to go there, dismiss it, or ignore it.
7. **Look-up links.** Each sign links to its SignBSL page and a SignBank search, built from the sign's meaning. A few may land on a search page or a near match rather than the exact sign. That's a limit of linking to someone else's dictionary.
8. **Some appendices are reshaped or left out.** The sign index is the searchable **Signs** page, and its 'Regional only' filter replaces the regional checklist. The grammar index, sources and Cycle 2 plan stay in the PDF only.
9. **No recording.** As agreed, you film on your own camera roll. The app only asks you to confirm you did.
10. **Dark mode** follows your phone's setting. That's the only visual addition.

## Files

| File | What it is |
|---|---|
| index.html | The page shell |
| app.js | All the app logic |
| app.css | Styling (mobile first, light and dark) |
| data.js | The workbook content, exported from the same source as the PDF |
| content.js | Guide text and checkpoint definitions |
| sw.js | Offline cache |
| manifest.webmanifest, icon-*.png | Home-screen app settings and icons |
