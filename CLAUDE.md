# Shiloh's Games (shilohsgames.com)

Games made by Shiloh, for young kids around age 8. Plain HTML/JS, no build step.
This repo is public: keep personal details (names, ages, emails) out of commits.
Hosted on GitHub Pages from `main` of LotsaPlots/shilohsgames; `CNAME` holds the domain.

## Layout
- `index.html`: the homepage. Add a card for every new game.
- `games/<game-name>/index.html`: one folder per game, self-contained.
- `counter.js`: visitor counter (GoatCounter). Every page loads it just before `</body>`;
  games use `<script src="../../counter.js" defer></script>`.
- `sitemap.xml`, `robots.txt`: for search engines. Add every new game to the sitemap, and give
  its page a description and canonical link like the other games have.
- `<32 letters and numbers>.txt`: IndexNow key, lets us tell Bing about new pages. Public on purpose.
- `google<code>.html`: proves to Google Search Console that we own the site. Never remove it.
- `_storage/<game-name>/`: finished games taken off the site. GitHub Pages skips folders starting
  with `_` (so never add a `.nojekyll` file). To bring one back: move it to `games/`, put its
  `homepage-card.html` back in `index.html`, and add it to the sitemap.

## Rules for every game
- **Home button, always on screen.** Every game has a fixed Home button (top-left,
  `href="../../"`, above any overlay) that is visible during play, pause, menus and
  end screens. While playing it sits on the game's top-left corner; when a menu shows it
  moves to the screen's corner (`placeHome()`). Keep the game's own top-bar text out from
  under it. Copy the `#home` markup, CSS, `placeHome()` and the `file:` link fix from
  `games/chopping-wood/index.html`.
- Works with keyboard, mouse and touch, and on phone screens held sideways.
- Write for young kids: short words, kind "try again" messages.
- Commits use the GitHub no-reply email, never a real email address.
