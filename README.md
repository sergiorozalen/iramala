# Iramala Games

The home page of [iramala.com](https://iramala.com), in English (default) and Spanish. A static site: no build, no server, no cookies. The language choice stays in the visitor's browser.

- **Add a game:** one more entry in `GAMES`, in `games.js`. The card, the die and the list inside every other game come from it. Its `kind` says who it is for: `solo`, `pair` or `group`; the "Two of us" choice shows up with the first `pair` game. The last entry gets the "New" stamp.
- **In the new game's page**, paste this where the list of games should go:

```html
<div id="more-games"></div>
<script async src="https://iramala.com/games.js" onerror="document.getElementById('more-games').style.display='none'"></script>
```

- **Way back:** "Iramala Games", at the top of each game, is an underlined link to `https://iramala.com/` (`?lang=es` from the Spanish version). If leaving would lose a round that is not saved, it asks first. Screens of a game that have a Menu button can leave it out.
- **Look:** `ink.css` and `ink.js`, the same two files in every game.
- **Words of this page:** `T`, in `index.html`. `?lang=es` opens it in Spanish.
- **`moved`**, in `games.js`: set it to `true` once a game answers at its iramala.com address. Until then its links go to irreflexiones.com.
- **Publishing:** Settings > Pages > Deploy from a branch > `main` / root. Every push publishes.

## Visit counter

The last part of `games.js` adds to daily totals in Supabase (`fuente/contador.sql`): pages opened, visits, rounds started and finished, by game, country and referring site. It keeps no IP address and no code for each visitor; `privacy.html` explains it and lets people opt out. Each game calls `window.IRAMALA?.count?.('start')` and `('finish')`.
