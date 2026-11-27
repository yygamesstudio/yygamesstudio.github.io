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
games/<game-slug>/      one folder per game or app:
    index.html          game page (hero, features, screenshots, store button)
    privacy.html        that app's privacy policy  -> paste this URL into Play Console + AdMob
    support.html        that app's support/FAQ page -> Play Console "website"/support link
    img/                icon-192.png, feature.jpg (1024x500), shot1..N.jpg (540x960)
```

## Add a new game or app
1. Copy `games/chroma-carousel/` to `games/<new-slug>/` (lowercase, dashes).
2. In the copy, replace the game name, texts, package name, store link and images in `img/`.
   Update `privacy.html` if the new app uses different services (analytics, login, purchases...).
3. In `index.html`, copy one `GAME CARD` block in the `#games` grid and point it at the new folder.
4. In `privacy.html` (root), add one line for the new app's policy.
5. `app-ads.txt`: nothing to do if the new app uses the same AdMob account.

## Before / after launch
- Support email is `support@yygamesstudio.com` (forwarded to the owner's inbox by the domain registrar).
- Play Store button: in `games/chroma-carousel/index.html`, replace the "Coming soon" span (see the
  `PLAY_LINK` comment) once the game is live, and change the home card pill to "Android".
- Rename `CNAME.pending` to `CNAME` once yygamesstudio.com's DNS points at GitHub Pages.
