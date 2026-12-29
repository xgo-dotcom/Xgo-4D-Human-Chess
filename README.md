# ♟️ Xgo 4D Human Chess — v1000.0

Giant-board human chess in 4D: people in costume as pieces on a huge plaza
board, three stacked layers (Ground, Sky, Portal), true 3D piece movement
between layers, Time Portal jumps (the 4th dimension, 3 tokens each), a
scrubbable timeline of past positions, and a simulated bot opponent.
Inspired by historic human chess spectacles such as St Petersburg 1924.

**Subscription: A$20/month · By Joel Garland · Single-file `index.html` ·
Works offline · Preview only until approved

## Navigation

All 7 pages (Play, Guide, Rules, Timeline, Moves, Quiz, Help) live in a
fixed bottom horizontal scroll wheel — no left rail, so the content uses
the full width (with bottom padding so nothing hides behind the bar).
Swipe sideways on touch, or use the mouse wheel over the bar (vertical
wheel movement scrolls it sideways). Each icon + inline label opens its
own separate page; the active page is highlighted gold and scrolls into
view in the wheel.

## Play

- You are White. Tap a human piece, tap a green dot (red ring = capture).
- Switch layers to see moves that climb between boards; mini boards show
  all 3 layers at once.
- Arm 🌀 Time Portal, select a piece, tap another layer to jump through
  time to the same square there (3 tokens each, counts as a move).
- Rook/queen slide along the layer axis, bishop/queen diagonally between
  layers, knight leaps 2+1 in any plane, king steps in 26 directions,
  pawns promote to queen. No castling/en passant (simplified house rules).
- Check, checkmate, stalemate, hint, undo, sound toggle, bot difficulty,
  move history with copy/export, timeline scrubber and a 4-question quiz.
- Game saves on-device (localStorage). No accounts, tracking or external
  links.

## Honest limits

Simulated human pieces and a simple on-device bot — no real online
players (that would need a server and accounts). Artwork is AI-generated
illustration, not a photograph. `icon.webp` (256×256) is embedded in
`index.html` so the single-file preview shows it.

## Test

`node test.js`

Ask-first / PR-only / moelzy merges. © 2026 Joel Garland / Xgo — All
Rights Reserved.

## 👑 Subscribe — A$20/month (Stripe or PayPal, subscription only)

- **Subscribe with Stripe — A$20/month:** live now — [subscribe safely on Stripe](https://buy.stripe.com/7sY14nbvdgUp8IebJM33W00) (pay only on Stripe checkout).
- **Subscribe with PayPal — A$20/month:** checkout being set up by the owner (not live yet, no payment taken here).
- Subscription only — no one-off purchase. Software package + app included; cancel any time with Stripe (or PayPal once live).
- Pay only on Stripe or PayPal checkout — never by bank transfer, gift card or code. No card details are entered in this app.
- PayPal subscription checkout is still being set up by the owner; the Stripe link above is the live checkout. Owner bank/tax setup stays inside Stripe/PayPal only — never in chat or this repo.

