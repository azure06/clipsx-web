# ClipsX - Search Console record (clipsx.app + docs.clipsx.app)

Source: Google Search Console via signed-in browser (no connector exists).
Data lags ~2-3 days. Never fill gaps with estimates.

## Latest snapshot - checked 2026-12-25, data through 2026-12-23

Performance, last 28 days (Nov 26-Dec 23):
- 30 clicks, 453 impressions, CTR 6.6%, avg position 11.7
- Last 7 days (Dec 17-Dec 23): 10 clicks, 171 impressions, CTR 5.8%, avg position 10.4
- Top queries (28d, 23 total, ALL rows checked): "clipsx" 20/147 (exact filter);
  "clips-x" 1/7 (brand variant); "x-rated clipboard" 0/8; "clips" 0/5;
  "clipx" 0/5; "clips x" 0/4; "clipboard x" 0/3; "clip x" 0/3;
  "clipsx app" 0/3; "clipsex" 0/2. Remaining rows 0-click brand variants.
- Top queries (7d, 17 total, ALL rows checked): "clipsx" 9/36 (exact filter);
  "x-rated clipboard" 0/5; "clips" 0/3; "clipx" 0/3; "clips-x" 0/2;
  "clips x" 0/2; "clipboard x" 0/2; "clip x" 0/1; "clipsx app" 0/1;
  "clipsex" 0/1. Only "clipsx" has clicks in 7d.
- **Zero generic non-brand query clicks in the full query lists of both
  windows; only "clipsx" and brand variant "clips-x" (28d) have clicks.
  The first generic click is still NOT confirmed. No ai clipboard,
  clipboard manager or クリップボード 履歴 mac rows appear in either window.**
- Top pages (28d, 20 rows total): /en 25/317 (exact filter);
  /en/download 3/117; /ja 1/41; /en/product 1/58; /en/pricing 0/34;
  /en/developers 0/21; /extensions 0/18; /en/blog 0/10; /en/faq 0/7;
  /ja/developers 0/5
- Top pages (7d, 15 rows total): /en 9/113 (exact filter);
  /en/download 1/66; /en/product 0/23; /ja 0/14; /en/pricing 0/13;
  /en/developers 0/8; /extensions 0/8; /en/faq 0/3; /en/blog 0/3;
  /ja/developers 0/2
- vs 2026-12-24 (data through Dec 22): 28d clicks 27 to 30, impressions
  430 to 453, CTR 6.3% to 6.6%, position 10.7 to 11.7. 7d clicks 7 to 10,
  impressions 163 to 171, CTR 4.3% to 5.8%, position 9.7 to 10.4.
- **Verification: tables re-read after fresh navigation with no differences,
  and exact filters matched the "clipsx" query and /en page in both windows.
  Some non-key query rows differ from the Dec 24 list, so they are not read
  as one-day moves.**
- Property note: sc-domain:clipsx.app (covers clipsx.app and docs.clipsx.app).

Indexing (Page Indexing report dated Dec 21, was Dec 18):
- 39 indexed, 183 not indexed (was 40/181, indexed -1, not-indexed +2)
- 128 "Crawled - currently not indexed", 20 redirects, 15 404s,
  12 "Discovered - currently not indexed", 5 noindex (was 3),
  2 duplicate without user-selected canonical, 1 blocked by robots.txt.
  Buckets sum to 183. Report does not name which page left the index;
  no watchlist page affected.

Live-verified indexed (URL Inspection, 2026-12-25), no state change:
- /en (crawled Dec 20 04:31), /ja (recrawled Dec 24 14:56),
  /en/blog (crawled Dec 20 18:56), /en/download (crawled Dec 24 03:48)

Live-verified still not indexed (URL Inspection, 2026-12-25), no change:
- docs/meaning-search (crawled Nov 10 09:00), docs/assistant-setup
  (Nov 10 08:58), docs/automation (Nov 10 08:58), docs/recall
  (Nov 11 15:07). No new crawl since Nov 10/11. No indexing requested.

Indexing requested 2026-11-10 (authorised by Gabriele):
- docs/assistant-setup, docs/automation, docs/ja/automation, docs/meaning-search
- docs/recall was BLOCKED by Google's daily quota on Nov 10; re-requested
  successfully on 2026-11-11. All 12 authorised URLs have now been requested.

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
| 2026-12-08 | Nov 8-Dec 5 (28d) | 19 | 263 | Clicks 18 to 19, imp 253 to 263, pos 5.9 to 6.1; 7d 7/81/8.6%/10.0 to 8/86/9.3%/9.9; still zero generic; indexing report refreshed to Dec 4: 41/173 (was 42/171, indexed -1, crawled-not-indexed 127 to 128, redirects 16 to 17); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-07 | Nov 7-Dec 4 (28d) | 18 | 253 | Clicks flat 18, imp 242 to 253, pos 5.6 to 5.9; 7d 8/77/10.4%/8.7 to 7/81/8.6%/10.0; still zero generic; /ja lost its 7d click; several JA pages got first 28d impressions (/ja/faq, /ja/developers, /ja/extensions, /ja/pricing, /ja/blog, /ja/contact, docs/ja/core-workflows); indexing report still Nov 30, totals 42/171 unchanged, all reason buckets identical; /en/blog recrawled Dec 6 10:30, still indexed; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-09 | Nov 9-Dec 6 (28d) | 18 | 267 | Clicks 19 to 18, imp 263 to 267, pos 6.1 to 6.6; 7d 8/86/9.3%/9.9 to 6/83/7.2%/11.4; still zero generic; new queries "xclips" 0/1 and "clips x" 0/1; indexing report still Dec 4, totals 41/173 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-10 | Nov 10-Dec 7 (28d) | 17 | 263 | Clicks 18 to 17, imp 267 to 263, pos 6.6 to 7.3; 7d 6/83/7.2%/11.4 to 6/77/7.8%/14.0; still zero generic; /en/meaning-search first 28d impressions (0/6); indexing report still Dec 4, totals 41/173 unchanged, all reason buckets identical; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11) |
| 2026-12-11 | Nov 11-Dec 8 (28d) | 16 | 266 | Clicks 17 to 16, imp 263 to 266, pos 7.3 to 7.6; 7d 6/77/7.8%/14.0 to 4/72/5.6%/15.4; **first listed generic clicks: クリップボード 履歴 mac 1/8 and ai clipboard 1/1** (verified re-read after first breakdown discarded as wrong; breakdown rows discontinuous with yesterday, treat with caution); indexing report refreshed to Dec 7: 41/174 (was 41/173); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); no indexing requested |
| 2026-12-12 | Nov 12-Dec 9 (28d) | 16 | 283 | Clicks flat 16, imp 266 to 283, pos 7.6 to 9.5; 7d 4/72/5.6%/15.4 to 3/88/3.4%/18.7; **CORRECTION: yesterday's two generic query clicks (クリップボード 履歴 mac, ai clipboard) absent from both windows today, verified by reload and re-read of all rows, so the Dec 11 breakdown was unreliable and the first generic click is NOT confirmed; zero generic among listed queries today**; indexing report still Dec 7, totals 41/174 unchanged, bucket list today differs from Dec 11 record for same report; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); no indexing requested |
| 2026-12-13 | Nov 13-Dec 10 (28d) | 18 | 306 | Clicks 16 to 18, imp 283 to 306, pos 9.5 to 9.7; 7d 3/88/3.4%/18.7 to 4/102/3.9%/17; **zero generic among ALL listed queries in both windows (full lists checked), first generic click still not confirmed**; /en/download second click (2/76); new query "cliplex" 0/3; indexing report still Dec 7, totals 41/174 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); no indexing requested |
| 2026-12-14 | Nov 14-Dec 11 (28d) | 19 | 310 | Clicks 18 to 19, imp 306 to 310, pos 9.7 to 9.6; 7d 4/102/3.9%/17 to 5/94/5.3%/16.9; **zero generic among ALL listed queries in both windows (full lists checked), first generic click still not confirmed**; /en/download 2/23 in 7d, /ja 1/3 in 7d; indexing report still Dec 7, totals 41/174 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); no indexing requested |
| 2026-12-15 | Nov 15-Dec 12 (28d) | 20 | 313 | Clicks 19 to 20, imp 310 to 313, pos 9.6 to 9.8; 7d totals identical 5/94/5.3%/16.9; **zero generic among ALL listed queries in both windows (full lists checked), first generic click still not confirmed**; indexing report refreshed to Dec 11: 40/177 (was 41/174, indexed -1, redirects 17 to 18, discovered 6 to 8); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); no indexing requested |
| 2026-12-16 | Nov 16-Dec 13 (28d) | 21 | 322 | Clicks 20 to 21, imp 313 to 322, pos 9.8 flat; 7d 5/94/5.3%/16.9 to 8/106/7.5%/14.3; **zero generic among ALL listed queries in both windows (full lists checked), first generic click still not confirmed**; /ja/developers now 1/3 in 28d and 1/1 in 7d; indexing report still Dec 11, totals 40/177 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); **first breakdown read today was wrong (showed /ja at 17 clicks), discarded after fresh navigation and exact filters**; no indexing requested |
| 2026-12-17 | Nov 17-Dec 14 (28d) | 22 | 321 | Clicks 21 to 22, imp 322 to 321, pos 9.8 to 9.7; 7d 8/106/7.5%/14.3 to 9/109/8.3%/12.5; **zero generic among ALL listed queries in both windows (full lists checked), first generic click still not confirmed**; /en 18/238; indexing report still Dec 11, totals 40/177 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); **first breakdown read today was wrong again (invented generic rows, docs impressions, mis-paired indexing labels), discarded after exact filters**; no indexing requested |
| 2026-12-18 | Nov 19-Dec 16 (28d) | 22 | 351 | Clicks flat 22, imp 321 to 351, pos 9.7 to 10.8 (window shifted two days); 7d 9/109/8.3%/12.5 to 9/119/7.6%/10.9; **zero generic among ALL listed queries in both windows, first generic click still not confirmed**; /en 18/260; indexing report updated to Dec 14: 42/179 (was 40/177, indexed +2, discovered 8 to 12); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); **first breakdown reads differed again, discarded after exact filters**; no indexing requested |
| 2026-12-19 | Nov 20-Dec 17 (28d) | 21 | 353 | Clicks 22 to 21, imp 351 to 353, pos 10.8 flat; 7d 9/119/7.6%/10.9 to 7/103/6.8%/10.3; **zero generic among ALL listed queries in both windows, first generic click still not confirmed**; /en 17/262; indexing report still Dec 14, totals 42/179 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); **first 28d query breakdown read differed again, discarded after fresh re-read and exact filter**; no indexing requested |
| 2026-12-20 | Nov 21-Dec 18 (28d) | 22 | 367 | Clicks 21 to 22, imp 353 to 367, pos 10.8 to 11.2; 7d 7/103/6.8%/10.3 to 7/116/6%/11.7; **zero generic among ALL listed queries in both windows, first generic click still not confirmed**; /en 18/267, recrawled Dec 20 04:31 still indexed; indexing report still Dec 14, totals 42/179 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); **first reads differed again, discarded after fresh re-reads and exact filters**; no indexing requested |
| 2026-12-21 | Nov 22-Dec 19 (28d) | 23 | 377 | Clicks 22 to 23, imp 367 to 377, pos 11.2 to 11.1; 7d 7/116/6%/11.7 to 8/126/6.3%/10.8; **zero generic among ALL listed queries in both windows (18 rows 28d, 13 rows 7d), first generic click still not confirmed; generic impressions appearing (ai clipboard 0/8, clipboard enhancer 0/5)**; /en 20/282, /en/blog recrawled Dec 20 18:56 still indexed; indexing report updated to Dec 18: 40/181 (was 42/179, indexed -2, redirects 18 to 20); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); some non-key page rows discontinuous with Dec 20, not read as one-day moves; no indexing requested |
| 2026-12-22 | Nov 23-Dec 20 (28d) | 25 | 391 | Clicks 23 to 25, imp 377 to 391, pos 11.1 to 10.9; 7d 8/126/6.3%/10.8 to 7/127/5.5%/11.2; **zero generic among ALL listed queries in both windows (20 rows 28d, 14 rows 7d), first generic click still not confirmed; no generic rows at all today, so Dec 21 generic-impression rows look unreliable**; /en 21/280; indexing report still Dec 18, totals 40/181 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); non-key rows discontinuous with Dec 21 but align with Dec 20, not read as one-day moves; no indexing requested |
| 2026-12-23 | Nov 23-Dec 20 (28d) | 25 | 391 | IDENTICAL window and header totals to Dec 22, no new data day; 7d 7/127/5.5%/11.2 identical; **zero generic among ALL listed queries in both windows (20 rows 28d, 14 rows 7d), first generic click still not confirmed**; /en 21/280; indexing report still Dec 18, totals 40/181 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); some non-key rows differ from Dec 22 for the same window, not read as moves; no indexing requested |
| 2026-12-24 | Nov 25-Dec 22 (28d) | 27 | 430 | Clicks 25 to 27, imp 391 to 430, pos 10.9 to 10.7 (window advanced two days); 7d 7/163/4.3%/9.7 (was 7/127/5.5%/11.2); **zero generic among ALL listed queries in both windows (21 rows 28d, 13 rows 7d), first generic click still not confirmed**; /en 23/303, /en/download recrawled Dec 24 03:48 still indexed; indexing report still Dec 18, totals 40/181 unchanged; no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); tables re-read and exact filters matched, no discrepancies; no indexing requested |
| 2026-12-25 | Nov 26-Dec 23 (28d) | 30 | 453 | Clicks 27 to 30, imp 430 to 453, pos 10.7 to 11.7; 7d 10/171/5.8%/10.4 (was 7/163/4.3%/9.7); **zero generic among ALL listed queries in both windows (23 rows 28d, 17 rows 7d), only clipsx 20/147 and brand variant clips-x 1/7 have clicks, first generic click still not confirmed**; /en 25/317, /ja recrawled Dec 24 14:56 still indexed; indexing report updated to Dec 21: 39/183 (was 40/181, indexed -1, noindex 3 to 5); no watchlist change (4 docs pages still crawled-not-indexed, no new crawl since Nov 10/11); tables re-read and exact filters matched; no indexing requested |
