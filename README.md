# Sugar Grove

An original, ad-free, privacy-friendly match-three game for iPhone and other modern browsers. No account, network API, analytics, advertising, frameworks, or build step. Six illustrated sweets, eight recurring garden themes, progressively harder levels, automatic saving, free hints and optional gentle sound.

## Play

Swipe a candy toward an adjacent square, or tap one candy and then its neighbor. Create three or more of the same candy horizontally or vertically. Invalid swaps cost nothing. Each cleared candy is worth 30 points, multiplied by the cascade number. Reach the goal before your moves run out to advance. Hints and retries are unlimited. Progress and best level score are stored on this device in browser storage, not synced; clearing website data removes them.

## Quick preview on a Mac

Open index.html in a current browser to play locally. For offline/install testing, serve it over localhost instead:

```sh
cd sugar-grove
python3 -m http.server 8000
```

Visit http://localhost:8000/. Stop the server with Ctrl+C. No dependency installation is needed.

## Publish on your GitHub Pages account (willolp1)

1. Extract the ZIP.
2. Create a new repository at https://github.com/new with owner **willolp1**, repository name **sugar-grove**, and visibility **Public** (if you want ordinary free GitHub Pages hosting). This is separate from interval-timer; it won’t overwrite it.
3. Upload the contents of the extracted sugar-grove folder to the repository root, including the icons directory and .nojekyll. If GitHub's file picker omits the hidden .nojekyll file, create a new empty file with that name.
4. Commit the files to main.
5. Open the repository’s **Settings → Pages**, set Source to **Deploy from a branch**, select **main** and **/(root)**, then Save.
6. Once GitHub Pages shows your published website, open the expected URL: https://willolp1.github.io/sugar-grove/

You don't need Cloudflare. GitHub Pages serves the static files, including the service worker, over HTTPS. No remote repository was created or changed by building this package.

Official instructions: https://docs.github.com/en/pages/getting-started-with-github-pages/configuring-a-publishing-source-for-your-github-pages-site

## Install on iPhone

Open the deployed HTTPS URL in Safari. Tap Share (or the page menu, then Share) → Add to Home Screen. Enable Open as Web App if shown, then Add. Launch Sugar Grove from its icon while connected once to allow the app assets to cache. After that, the app is designed to work offline.

Official Apple instructions: https://support.apple.com/guide/iphone/iphea86e5236/ios

## Tests and acceptance checklist

Run `node test.cjs` and `node integration-test.cjs` inside this folder if Node is installed.

- Engine: line and intersecting matches, row boundaries, gravity and refill, scoring, saved-state validation, 100 generated starting boards, and hundreds of moves and cascade rounds.
- Application integration: simulated DOM, hint and swap logic, valid and invalid moves, swipe handler, restore, help, restart, win, retry.
- PWA integration: simulated service worker install, cache entries and cleanup, offline HTML and CSS, manifest and icon sizes.
- Real browser rendering, real iPhone touch/installation, and real offline mode remain to be verified: this build environment could not launch the local browser or bind a test server.

On your iPhone: verify the board fits your screen; play a tap and swipe match; try an invalid move; use Hint; reload and check saved progress; install to the home screen; launch once online; enable airplane mode and relaunch; make a move; then restore connectivity. A real-device test is recommended before sharing the game.

## Updating later

Change the files and commit them to the repository. Increment the cache version in sw.js when publishing a change so existing installations fetch the new assets. To adjust difficulty, edit levelInfo in engine.js. The source includes all artwork as SVG paths and PNG app icons; no external assets are needed.
