# Pyrose Apps — website

Static site for **Pyrose Apps**, the app studio of Varun C. The first app on the site is **OmniFile**.

Plain HTML, CSS and JavaScript. No build step, no dependencies, no framework. It runs from any static host.

## Files

```
index.html            All page content (hero, promises, features, preview, future apps, contact, footer)
assets/styles.css     Base styles: colours, fonts, header and hero. Edit :root at the top
assets/sections.css   Styles for the page sections (promises, features, preview, future apps, about, footer)
assets/site.js        Site settings (brand name, Google Play link, APK link, future apps) and small page logic
assets/favicon.svg    Browser tab icon
.nojekyll             Tells GitHub Pages to serve the files as they are
```

## Run it locally

From this folder:

```bash
python3 -m http.server 3000
```

Open <http://localhost:3000>. Any static file server works.

## Change the text

Open `index.html` and edit the text between the tags. Each section has a comment above it:

- `Hero / OmniFile landing` — app name, slogan, short description, buttons
- `Promises` — the five promises
- `Features` — the four tools
- `Preview` — the three phone illustrations and their captions
- `Future apps` — heading and the "Follow the build" card
- `About / Contact` — bio and contact links

## Rename the brand

1. Open `assets/site.js` and change `brandFirst` and `brandSecond` in the `SITE` block. For example, `"Pyrose"` + `"Apps"` becomes `"Your"` + `"Studio"`.
2. Open `index.html` and change the `<title>`, the `<meta name="description">` and the two `og:` meta tags. These are the only places the old name stays, because search engines and link previews read them before JavaScript runs.

The script updates every brand mention on the page, including the header, hero, future apps, about text and footer.

## Switch on the Google Play button

The button is off by default. It shows **"Google Play · coming soon"** and a note that says OmniFile is not on Google Play yet.

1. Open `assets/site.js`.
2. Put the real Play Store link in `playStoreUrl`:

```js
playStoreUrl: "https://play.google.com/store/apps/details?id=...",
```

3. Save and reload. The button becomes a live link that says **"Get OmniFile on Google Play"**, opens in a new tab, and the note under it hides.

To switch it off again, set `playStoreUrl` back to `""`.

## Update the APK download link

The **Download APK** button in the OmniFile section points to the APK in a GitHub release. The link lives in `assets/site.js`.

When you upload a new release APK:

1. Open `assets/site.js` and change `apkUrl` to the new release asset link:

```js
apkUrl: "https://github.com/VARUN122134/pyrose-apps/releases/download/v1.0.1-omnifile/OmniFile-v1.0.1.apk",
```

2. In `index.html`, update the text under the button (version, size and Android version) if they changed:

```html
<p class="play-note apk-note" data-apk-note>Direct APK install. Version 1.0.1. About 73 MB. Needs Android 8.0 or newer.</p>
```

3. Optional: change the `download` file name on the same button in `index.html`.

4. Commit and push to `main`. GitHub Pages publishes the change in about a minute.

To hide the button, set `apkUrl` to `""`. This also hides the line under it.

## Add a future app

Open `assets/site.js` and add one object to the `FUTURE_APPS` list:

```js
const FUTURE_APPS = [
  {
    name: "Next app",
    tag: "To be announced",
    text: "The next Pyrose Apps project will be listed here when it is ready.",
    link: "",
  },
  {
    name: "App name",
    tag: "In the works",
    text: "One short sentence about the app.",
    link: "https://github.com/VARUN122134/your-repo", // optional
  },
];
```

- `tag` is the small label at the top of the card.
- `link` is optional. With a link, the whole card is clickable and shows an arrow. Without a link, it is a plain card.
- Delete the placeholder object when the first real app is added.
- Cards sit in a two-column grid on wide screens and one column on phones.

## Replace the illustrations with real screenshots

The three phones in the **Preview** section are drawn with HTML and CSS. They are illustrations, not real screenshots, and the page says so.

When real screenshots exist:

1. Put the image files in `assets/` (for example `assets/omni-convert.png`).
2. In `index.html`, inside each `.preview-card`, replace the `<div class="mini-phone">...</div>` block with:

```html
<img class="shot" src="assets/omni-convert.png" alt="OmniFile convert screen" width="540" height="1080" loading="lazy">
```

3. Add this to the end of `assets/sections.css`:

```css
.shot {
  width: min(214px, 100%);
  height: auto;
  border-radius: 28px;
  border: 1px solid var(--line);
}
```

4. Update the section note under "A first look" so it no longer calls them illustrations.

## Change colours or fonts

Open `assets/styles.css` and edit the values in `:root` at the top:

- `--ember` and `--ember-2` are the orange accent.
- `--bg`, `--surface`, `--text`, `--muted` control the dark theme.
- `--font-display` and `--font-body` control the fonts. The fonts load from Google Fonts in `index.html`; remove those `<link>` tags to use system fonts only.

Layout styles for each section live in `assets/sections.css`. Both files load in `index.html`, in that order.

## Deploy to GitHub Pages

The site is already set up for GitHub Pages from the `main` branch, root folder.

- Repository: <https://github.com/VARUN122134/pyrose-apps>
- Live URL: <https://varun122134.github.io/pyrose-apps/>

To publish an update:

```bash
git add .
git commit -m "Update site content"
git push origin main
```

GitHub Pages rebuilds in about a minute. To set it up on a new repository: **Settings → Pages → Build and deployment → Source: Deploy from a branch → Branch: `main`, folder `/ (root)` → Save**.

The site also works on any other static host (Netlify, Cloudflare Pages, Vercel, Freebuff Sites). Upload the folder as it is.

## Keep the copy honest

- Do not add app features, prices, release dates or download links that do not exist.
- Do not say an app is on Google Play until it is live there.
- Keep the "not on Google Play yet" note until the button is switched on.
- Keep the APK note (version, size and Android version) correct when you upload a new APK.
