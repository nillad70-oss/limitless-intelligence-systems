# LIS Business Intelligence: brand kit for automatic posts

This branch (`lis-brand-kit`) holds everything the scheduled LIS posting tasks need, so they run in the cloud without Leonilla's Mac.

## Files

- **`logo.png`**: the MASTER LIS logo. Its SHA-256 is `19d4b2325073a715912d10f4d905d25dc1f5bdd84399c7d76f4e5e862d591aed`.
  - Never redraw, regenerate or alter it.
- **Fonts**: `cinzel-700.woff2` (headline serif) and `montserrat-latin-500/600/800-normal.woff2` (body). Both are SIL OFL.
- **`reference-card.html`**: the approved single news card, 1080×1350. Reuse its CSS and structure.
- **`carousel-style.css` + `carousel-reference-gen.py`**: the approved 7-slide teaching carousel.
- **`posted-log.jsonl`**: one line per news card. Never repeat a story.
- **`carousel-log.jsonl`**: one line per carousel. Never repeat a topic.

## Render

```
google-chrome --headless=new --no-sandbox --disable-gpu --hide-scrollbars --allow-file-access-from-files --window-size=1080,1350 --virtual-time-budget=3000 --screenshot=out.png file://$PWD/page.html
```

Keep the html file in the same folder as `logo.png` and the fonts.

## Logs

After each successful post, append to the right log, then commit and push to this branch:

```
git -c push.negotiate=true push origin lis-brand-kit
```
