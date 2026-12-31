# YY Games website

A static studio site (plain HTML + one CSS file, no build step) for GitHub Pages or any static host.
All links are relative, so it works on any domain.

```
index.html              studio home: hero, games grid, about, contact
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
    img/                icon-192.png, icon.webp, og.jpg (1200x630), s1..sN.webp (600x1068)
```

## Add a new game or app
1. Copy `games/chroma-carousel/` to `games/<new-slug>/` (lowercase, dashes).
2. In the copy, replace the game name, texts, package name, store link and images in `img/`.
   Update `privacy.html` if the new app uses different services (analytics, login, purchases...).
3. In `index.html`, copy one `<section class="scene ...">` block and point it at the new folder. Its `.land` block holds the hills and the scenery standing on them (positions are percentages, so they stay put at every size); the last hill's colour must match the next section's top colour, and `--pad` on the section keeps the text above the tallest picture.
4. In `privacy.html` (root), add one line for the new app's policy.
5. `app-ads.txt`: nothing to do if the new app uses the same AdMob account.

## Before / after launch
- Support email is `support@yygamesstudio.com` (forwarded to the owner's inbox by the domain registrar).
- After changing `assets/style.css`, `site.js` or `toy.js`, raise the `?v=` number on every page so browsers load the new file.
- Bump `games/chroma-carousel/version.json` with each game release.
