# Product Dataset Refresh Procedure

This repository's product catalogue is maintained in `products-data.js`. Every requested dataset refresh must re-verify release timing for **every product**, not only products whose specifications or prices changed.

## Required release-date checks

For each product:

1. Search the manufacturer's newsroom, launch announcement, product archive, support pages, and regional launch material first.
2. Cross-check the date against at least one independent, reputable source (for example, a major technology publication or established industry publication). Prefer two sources that agree on the same event and date.
3. Record the earliest confirmed general retail availability or first-shipment date as `releaseDate`. If the product has not shipped yet and public pre-orders are the only confirmed way to obtain it, record the preorder opening date and set `releaseDateBasis: "preorder"`. When an actual retail/ship date is known, use that instead of an earlier preorder date.
4. If no retail release date can be verified, use the official announcement date and set `releaseDateBasis: "announced"`. Do not invent a day. If only a month is supported, use the first day of that month as a sortable placeholder and set `releaseDatePrecision: "month"`.
5. If a product is only a concept or has not been released, set `releaseDate: null`, `releaseDateBasis: "not-released"`, record its `announcementDate` separately, and retain the official announcement source. It will sort after released products.
6. Update `releaseDateSource` and `releaseDateCheckedAt` whenever the date is rechecked. Keep the product's existing `year` field for catalogue metadata; the Newest First sort uses `releaseDate`.
7. Recheck all release dates after any material catalogue refresh. If sources conflict, record the best-supported date and explain the conflict in the product's `summary` rather than silently choosing an unsupported date.

## Fields

- `releaseDate`: ISO date string (`YYYY-MM-DD`) or `null`.
- `releaseDateBasis`: `available`, `preorder`, `announced`, or `not-released`.
- `releaseDatePrecision`: `day`, `month`, or `none`. A month-only date uses `YYYY-MM-01` solely as a sortable placeholder.
- `releaseDateSource`: URL supporting the recorded date or status.
- `releaseDateCheckedAt`: date the source was last checked (`YYYY-MM-DD`).
- `announcementDate`: optional ISO date for an announced but not-yet-released product.

## Sorting

The `Newest First` option sorts descending by `releaseDate`. Products without a confirmed release date are placed last. The sort must not fall back to the broad `year` field, because that cannot distinguish products released in the same year.
