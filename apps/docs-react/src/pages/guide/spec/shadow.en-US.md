---
title: Elevation
---

Use a hairline and soft projection to express elevation. `boxShadow` combines hairline + overlay; secondary combines hairline + two projection layers; tertiary and Card combine hairline + 100 + card.

## Light and dark elevation

Dark elevation uses black projections and a white .12 hairline. `colorShadow` controls the projection; hairline color follows background brightness independently of text color.

Foundation CSS uses a 1px hairline, reduced to .5px at 1.5dppx. Runtime shadows use a deterministic 1px width. Check arrow seams and doubled edges on bordered components.

<SpecTokens group="elevation" />
