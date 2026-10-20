---
title: Motion
---

Use enter `(0.19,1,0.22,1)` for appearance, exit `(0.8,0,0.4,1)` for dismissal, and move `(0.65,0,0.35,1)` for positional changes. Foundation durations are basic 150ms and relaxed 300ms; runtime component durations remain 0.1/0.2/0.3s.

<SpecTokens group="motion" />

## Reduced motion

Respect `prefers-reduced-motion` in the application: set ConfigProvider `theme={{ token: { motion: false } }}` when the media query matches, reducing runtime durations to 0s. Disable unnecessary animations and transitions for custom Frames under the same query.
