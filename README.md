# Fingerpaint

A calm sensory touch-canvas for iPad with 14 generative, fluid, and physics modes.

**Live:** https://profasaf.github.io/fingerpaint/

Each mode is a self-contained page stored inside `index.html` (base64, in `MODES`), with a 300x200 thumbnail in `THUMBS`. The newer modes keep their readable source in `modes/`. After editing one, put it back into `index.html` and bump `CACHE` in `sw.js`:

```bash
node modes/embed.mjs bubbles Bubbles
```

**Bubbles** (`modes/bubbles.html`): soap bubbles bounce around the screen until every one is popped. Each pop splits a bubble into three smaller ones, a few sizes down. The smallest ones drift slowly and spread out, so the end of a batch is like popping bubble wrap: tap them or swipe through a row. When the last one pops, a new batch drifts in.
