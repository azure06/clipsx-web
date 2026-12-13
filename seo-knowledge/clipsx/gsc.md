# ClipsX — Search Console record (clipsx.app + docs.clipsx.app)

Source: Google Search Console via signed-in browser (no connector exists).
Data lags ~2–3 days. Never fill gaps with estimates.

## Latest snapshot - checked 2026-12-07, data through 2026-12-04 (new data day Dec 4)

Performance, last 28 days (Nov 7-Dec 4):
- 18 clicks, 253 impressions, CTR 7.1%, avg position 5.9
- Last 7 days: 7 clicks, 81 impressions, CTR 8.6%, avg position 10.0
- Top query: "clipsx" - 14 clicks / 139 impressions (28d)
- All other listed queries 0 clicks: clipcache 0/4, clipsdx 0/2,
  "clips-x" 0/2, clipx 0/2, "clip x free" 0/1, "clip x" 0/1,
  "clipoox" 0/1, "clipxes" 0/1 (9 queries shown)
- 7d queries: "clipsx" 5/40; "clipsdx" 0/2; "clipx" 0/2;
  "clipcache" 0/2; "clips-x" 0/1; "clip x" 0/1; "clipxes" 0/1 (7 shown)
- **Generic (non-brand) clicks: still zero among listed queries.**
- Top pages (28d): /en 16 clicks/206 imp; /en/download 1/55; /en/product 1/40;
  /ja 1/6; /en/pricing 0/16; /en/terms 0/9; /en/changelog 0/9;
  /en/meaning-search 0/6; /en/contact 0/5; /ja/download 0/4;
  /en/privacy 0/4; /en/developers 0/4; /ja/faq 0/3 (new);
  /ja/developers 0/2 (new); /ja/extensions 0/2 (new); /en/blog 0/2;
  docs/ja/core-workflows 0/1 (new); /ja/pricing 0/1 (new);
  /ja/blog 0/1 (new); /en/blog/why-clipboard-extensions-need-boundaries 0/1;
  /extensions 0/1; /ja/contact 0/1 (new)
- Top pages (7d): /en 6/67; /en/download 1/18; /en/product 0/19;
  /en/terms 0/5; /en/pricing 0/5; /en/developers 0/3; /en/changelog 0/3;
  /en/meaning-search 0/2; /en/privacy 0/2; /ja 0/1; /extensions 0/1;
  /en/contact 0/1; /en/blog 0/1
- vs 2026-12-06 (data through Dec 3): clicks flat 18, impressions
  242 to 253, CTR 7.4% to 7.1%, position 5.6 to 5.9; 7d 8/77/10.4%/8.7 to
  7/81/8.6%/10.0. One new data day; /ja lost its 7d click (1/2 to 0/1).
  Several JA pages got their first impressions in 28d (/ja/faq, /ja/developers,
  /ja/extensions, /ja/pricing, /ja/blog, /ja/contact, docs/ja/core-workflows).
  All listed clicks still brand.
- Note: GSC display quirk - the 28d top-pages rows sum to 19 clicks and
  379 impressions vs the 18-click / 253-impression header totals
  (7d rows sum to 7 clicks, matching).
  Figures reproduced as displayed, not reconciled.
- Property note: the account lists only domain properties, so this check used
  sc-domain:clipsx.app (covers clipsx.app and docs.clipsx.app); figures are
  consistent with previous days, same property data as before.

Indexing (Page Indexing report still dated Nov 30):
- 42 indexed, 171 not indexed - identical totals to the Dec 6 check
- 127 "Crawled - currently not indexed", 16 redirects,
  15 404s (stale docs JS chunks, harmless), 6 "Discovered -
  currently not indexed", 3 duplicate-no-canonical,
  2 noindex, 2 duplicate Google-chose-canonical. All reason buckets identical.

Live-verified indexed (URL Inspection, 2026-12-07) - /en and /ja last crawled Dec 3, still indexed:
- /en (crawled Dec 3 01:41), /ja (crawled Dec 3 01:04), /en/blog (crawled Dec 6 10:30),
  /en/download (crawled Nov 18 16:51)
- Root https://clipsx.app/ NOT indexed - "Page with redirect", canonical /en.
  By design, not a problem.

Live-verified still not indexed (URL Inspection, 2026-12-07):
- docs/meaning-search (crawled Nov 10 09:00), docs/assistant-setup
  (Nov 10 08:58), docs/automation (Nov 10 08:58), docs/recall (last crawl
  Nov 11 15:07 - recrawled after the Nov 11 indexing request, still
  declined). Google's call now.

Indexing requested 2026-11-10 (authorised by Gabriele):
- docs/assistant-setup, docs/automation, docs/ja/automation, docs/meaning-search
- docs/recall was BLOCKED by Google's daily quota on Nov 10; re-requested
  successfully on 2026-11-11 (~15:05 JST). All 12 authorised URLs have now
  been requested. Requesting only queues a priority crawl — indexing is
  Google's call.

Blog visibility (the real problem, not indexing):
- 0 clicks, at most 2 impressions per blog URL over 28 days; /en/blog indexed but
  0 impressions in the checked windows. No blog URL appears in the top 10 pages
  in either window this check.

## History

| Checked | Window | Clicks | Impr. | Notes |
|---|---|---|---|---|
| 2026-11-07 (export) | Oct 10–Nov 4 | 12 | 183 | "clipsx" 8 clicks pos 1.94; zero generic |
| 2026-11-10 | Oct 11–Nov 7 (28d) | 9 | 190 | "clipsx" 5 clicks pos 2.1; zero generic |
| 2026-11-11 | Oct 12–Nov 8 (28d) | 8 | 182 | "clipsx" 6 clicks/117 imp; zero generic; docs watchlist still crawled-not-indexed; recall re-requested (12/12 done) |
| 2026-11-12 | Oct 13–Nov 9 (28d) | 8 | 173 | "clipsx" 7 clicks/111 imp; zero generic; no watchlist change; recall recrawled Nov 11, still not indexed; totals 42/165 unchanged |
| 2026-11-13 | Oct 14–Nov 10 (28d) | 8 | 171 | "clipsx" 8 clicks/113 imp; zero generic; 7d clicks 3→4; no watchlist change; totals 42/165 unchanged (report Nov 9); discovered 3→0, crawled-not-indexed 125→127 |
| 2026-11-14 | Oct 14–Nov 10 (28d) | 8 | 171 | IDENTICAL to Nov 13 — no new data (performance still through Nov 10, indexing report still Nov 9); zero generic; no watchlist change |
| 2026-11-15 | Oct 16–Nov 12 (28d) | 9 | 172 | First new data since Nov 13: clicks 8→9, pos 8.6→7.2; still zero generic (all 9 clicks "clipsx"); 7d 4/38/10.5%/3.3; indexing report still Nov 9, totals 42/165 unchanged; no watchlist change |
| 2026-11-16 | Oct 17–Nov 13 (28d) | 9 | 173 | Essentially flat (9/172→9/173); still zero generic; 7d 4/37/10.8%/3.1; indexing report updated to Nov 13: 42/167 (not-indexed +2, discovered 0→2); no watchlist change |
| 2026-11-17 | Oct 18–Nov 14 (28d) | 8 | 178 | Clicks 9→8, imp 173→178, pos 7.2→6.7; still zero generic (all 8 "clipsx"); 7d 4/44/9.1%/2.7; indexing report still Nov 13, totals 42/167 unchanged; /en recrawled Nov 16 21:35, still indexed; no watchlist change |
| 2026-11-19 | Oct 20–Nov 16 (28d) | 10 | 178 | Clicks flat 10, imp 179→178, pos 6.7→5.6; still zero generic (all 10 "clipsx"); 7d 4/51/7.8%/3.0; indexing report still Nov 13, totals 42/167 unchanged; /ja recrawled Nov 19 02:02, /en/download recrawled Nov 18 16:51, both still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-18 | Oct 19–Nov 15 (28d) | 10 | 179 | Clicks 8→10, imp 178→179, CTR 4.5%→5.6%, pos 6.7 flat; still zero generic (all 10 "clipsx"); 7d 5/51/9.8%/2.6 (all 5 clicks from /en); indexing report still Nov 13, totals 42/167 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-20 | Oct 21–Nov 17 (28d) | 10 | 178 | Clicks flat 10, imp 178 flat, pos 5.6→5; still zero generic (all 10 "clipsx"); 7d 3/54/5.6%/3.5 (was 4/51/7.8%/3.0); indexing report updated to Nov 16, totals 42/167 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-22 | Oct 23-Nov 19 (28d) | 11 | 180 | Clicks 10 to 11, imp 178 to 180, pos 5.1 to 4.6; still zero generic (all 11 "clipsx"); 7d 4/56/7.1%/3.7 (was 3/51/5.9%/3.9); indexing report still Nov 16, totals 42/167 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-23 | Oct 24-Nov 20 (28d) | 11 | 184 | Clicks flat 11, imp 180 to 184, pos 4.6 to 4.4; still zero generic (all 11 "clipsx"); 7d 4/59/6.8%/3.8 (was 4/56/7.1%/3.7); new query "clip x free" 0/1; indexing report still Nov 16, totals 42/167 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-24 | Oct 25-Nov 21 (28d) | 12 | 193 | Clicks 11 to 12, imp 184 to 193, CTR 6.0% to 6.2%, pos 4.4 flat; 7d 4/59/6.8%/3.8 to 5/62/8.1%/4.0; 12th 28d click and 5th 7d click not attributed to any listed query (top query "clipsx" still 11/128); still zero generic among listed queries; indexing report still Nov 16, totals 42/167 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-25 | Oct 26-Nov 22 (28d) | 12 | 195 | Clicks flat 12, imp 193 to 195, CTR 6.2% flat, pos 4.4 to 4.6; 7d 5/62/8.1%/4.0 to 3/58/5.2%/5.2; new query "clips-x" 0/1; still zero generic among listed queries; indexing report still Nov 16, totals 42/167 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-26 | Oct 27-Nov 23 (28d) | 11 | 204 | Clicks 12 to 11, imp 195 to 204, CTR 6.2% to 5.4%, pos 4.6 flat; 7d 3/58/5.2%/5.2 to 3/66/4.5%/4.7; still zero generic among listed queries; indexing report still Nov 16, totals 42/167 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-28 | Oct 29-Nov 25 (28d) | 10 | 209 | Clicks 11 to 10, imp 205 to 209, pos 4.4 to 3.9; 7d 3/66/4.5%/4.1 to 2/69/2.9%/3.9; still zero generic; indexing report still Nov 23, totals 42/171 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-27 | Oct 27-Nov 23 (28d) | 11 | 205 | Same window, no new data day: clicks flat 11, imp 204 to 205, pos 4.6 to 4.4; 7d 3/66/4.5%/4.7 to 3/66/4.5%/4.1; still zero generic; indexing report refreshed to Nov 23: 42/171 (not-indexed +4, all in discovered-not-indexed 2 to 6); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-30 | Oct 31-Nov 27 (28d) | 12 | 225 | Clicks 11 to 12, imp 218 to 225, pos 4.2 to 4.0; 7d 2/71/2.8%/4.8 to 3/76/3.9%/4.6; still zero generic; /ja first click (1/10); indexing report now dated Nov 27, totals 42/171 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-11-29 | Oct 30-Nov 26 (28d) | 11 | 218 | Clicks 10 to 11, imp 209 to 218, pos 3.9 to 4.2; 7d 2/69/2.9%/3.9 to 2/71/2.8%/4.8; still zero generic; /en/product first click (1/22); new query "clipoox" 0/1; indexing report still Nov 23, totals 42/171 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-01 | Nov 1-Nov 28 (28d) | 12 | 227 | Clicks flat 12, imp 225 to 227, pos 4.0 to 4.3; 7d 3/76/3.9%/4.6 to 2/71/2.8%/5.6; still zero generic; indexing report still Nov 27, totals 42/171 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-02 | Nov 2-Nov 29 (28d) | 14 | 230 | Clicks 12 to 14, imp 227 to 230, pos 4.3 to 4.4; 7d 2/71/2.8%/5.6 to 4/75/5.3%/5.2; still zero generic; indexing report still Nov 27, totals 42/171 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-03 | Nov 3-Nov 30 (28d) | 14 | 235 | Clicks flat 14, imp 230 to 235, pos flat 4.4; 7d 4/75/5.3%/5.2 to 4/69/5.8%/5.4; still zero generic; indexing report still Nov 27, totals 42/171 unchanged, all reason buckets identical; /en and /ja recrawled Dec 3 01:41 and 01:04, still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-04 | Nov 4-Dec 1 (28d) | 16 | 236 | Clicks 14 to 16, imp 235 to 236, pos 4.4 to 4.5; 7d 4/69/5.8%/5.4 to 6/74/8.1%/6.1; still zero generic; new query "clipsdx" 0/1; indexing report refreshed to Nov 30, totals 42/171 unchanged, all reason buckets identical; /en and /ja recrawled Dec 3 01:41 and 01:04, still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-05 | Nov 5-Dec 2 (28d) | 18 | 238 | Clicks 16 to 18, imp 236 to 238, pos 4.5 to 5.0; 7d 6/74/8.1%/6.1 to 8/75/10.7%/7.7; still zero generic; new queries "clipx" 0/2 and "clip x" 0/1; indexing report still Nov 30, totals 42/171 unchanged, all reason buckets identical; /en and /ja last crawled Dec 3, still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-06 | Nov 6-Dec 3 (28d) | 18 | 242 | Clicks flat 18, imp 238 to 242, pos 5.0 to 5.6; 7d 8/75/10.7%/7.7 to 8/77/10.4%/8.7; still zero generic; /en/download first click (1/52); new query "clipxes" 0/1; indexing report still Nov 30, totals 42/171 unchanged, all reason buckets identical; /en and /ja last crawled Dec 3, still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-07 | Nov 7-Dec 4 (28d) | 18 | 253 | Clicks flat 18, imp 242 to 253, pos 5.6 to 5.9; 7d 8/77/10.4%/8.7 to 7/81/8.6%/10.0; still zero generic; /ja lost its 7d click; several JA pages got first 28d impressions (/ja/faq, /ja/developers, /ja/extensions, /ja/pricing, /ja/blog, /ja/contact, docs/ja/core-workflows); indexing report still Nov 30, totals 42/171 unchanged, all reason buckets identical; /en/blog recrawled Dec 6 10:30, still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
