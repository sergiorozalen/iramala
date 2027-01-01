# Iramala Games

The home page of [iramala.com](https://iramala.com), in English (default) and Spanish. A static site: no build, no server, no cookies. The language choice stays in the visitor's browser.

- **Add a game:** one more entry in `GAMES`, in `games.js`. The card, the die and the list inside every other game come from it. The last entry gets the "New" stamp.
- **In the new game's page**, paste this where the list of games should go:

```html
<div id="more-games"></div>
<script async src="https://iramala.com/games.js" onerror="document.getElementById('more-games').style.display='none'"></script>
```

- **Look:** `ink.css` and `ink.js`, the same two files in every game.
- **Words of this page:** `T`, in `index.html`. `?lang=es` opens it in Spanish.
- **`moved`**, in `games.js`: set it to `true` once a game answers at its iramala.com address. Until then its links go to irreflexiones.com.
- **Publishing:** Settings > Pages > Deploy from a branch > `main` / root. Every push publishes.
