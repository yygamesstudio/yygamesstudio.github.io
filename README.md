# YY Games website

A static studio site (plain HTML + one CSS file, no build step) for GitHub Pages or any static host.
All links are relative, so it works on any domain.

```
index.html              studio home: hero, games grid, about, contact
about.html, contact.html  studio pages
learn/                  study notes for QuizSpark players (one page per topic)
privacy.html            index of every app's privacy policy + website privacy note
404.html                not-found page
app-ads.txt             AdMob publisher line — ONE file covers ALL apps (must stay at the site root)
assets/style.css        shared styles for every page
assets/img/logo.svg     studio logo / favicon
assets/art/*.webp       scenery and characters exported from the game (ChromaCarousel/assets/map)
assets/site.js          screenshot viewer, sample quiz question, "pick a world" stage on the game page
assets/toy.js           the playable mini carousel in the home page hero (3 boards, all solvable)
quizspark/              the QuizSpark web game (maintained separately)
games/<game-slug>/      one folder per game or app:
    index.html          game page (hero, features, screenshots, store button)
    privacy.html        that app's privacy policy  -> paste this URL into Play Console + AdMob
    support.html        that app's support/FAQ page -> Play Console "website"/support link
    guides/             (Chroma Carousel) player guides and the level finder
    levels.json         (Chroma Carousel) data for the level finder, measured from the game's own code
    img/                icon-192.png, icon.webp, og.jpg (1200x630), s1..sN.webp (600x1068)
```

## Add a new game or app (works from any computer)
The site is edited from more than one computer, so start from the newest copy:
`git clone https://github.com/yygamesstudio/yygamesstudio.github.io.git`, or `git pull` in an existing copy.
Commit and `git push` when done. Pushing to `main` publishes the site within a few minutes.

Have ready: name, one-sentence pitch, store or play link, package name, square icon, 4 to 8 portrait screenshots,
which services it uses (ads, accounts, online play), and whether it is released yet.

1. Copy `index.html`, `support.html` and `privacy.html` from `games/chroma-carousel/` to `games/<new-slug>/` (lowercase, dashes). Do not copy `guides/`, `levels.json` or `version.json`.
2. Replace the name, texts, package name, links and images. Remove sections that belong to Chroma Carousel only (pick a world, powers, guides).
   Rewrite `privacy.html` for what the new game really does. Never leave the old game's claims in.
3. In the home page, copy one `<section class="scene ...">` block and point it at the new folder. Its `.land` block holds the hills and the scenery standing on them (positions are percentages, so they stay put at every size); the last hill's colour must match the next section's top colour, and `--pad` on the section keeps the text above the tallest picture. Update the home page title and description too.
4. Add the game to: root `privacy.html`, `about.html`, `contact.html`, the footer of every page, and `sitemap.xml`.
5. Add 3 or more guide pages about the game in `games/<new-slug>/guides/` (copy the structure of a Chroma Carousel guide). Use only facts checked in the game. AdSense refused the site once (19 Dec 2026) for "low value content", so a page with little to read hurts.
6. `app-ads.txt`: nothing to do if the new app uses the same AdMob account.
7. Check at 320, 390, 768 and 1440 px wide: nothing runs off the screen, the menu stays on one line, no broken links.

## Before / after launch
- Support email is `support@yygamesstudio.com` (forwarded to the owner's inbox by the domain registrar).
- After changing `assets/style.css`, `site.js`, `finder.js` or `toy.js`, raise the `?v=` number on every page so browsers load the new file.
- Bump `games/chroma-carousel/version.json` with each game release.
- Guides quote exact game numbers (prices, rewards, pars). If the game changes them, update `games/chroma-carousel/guides/` and `levels.json`.
