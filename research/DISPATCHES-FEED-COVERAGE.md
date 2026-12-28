# Dispatches publisher/feed coverage audit

Checked 2026-12-28 UTC; public feed XML only, no publisher article pages, login, subscription bypass or full article text pulled. Counts are usable headline/link entries returned by the endpoint at the time of this probe, not claims of continuous availability. Cloud network produced intermittent timeouts, HTTP 403/402/429 and 5xx; an unavailable result is not proof that a publisher lacks RSS.

## Coverage

- Masthead: 50 publishers; all have at least one enabled, topic-mapped headline feed (ABC/BBC aliases normalized).
- Original configured catalog: 103 rows (101 enabled), 50 parsed successfully in this particular probe; further successful direct/fallback candidates were tested separately. Updated catalog: 115 rows (113 enabled).
- Newly added, independently parsed direct feeds: CBS News (30), ProPublica (20), IndieWire (12), 9to5Google (100), ServeTheHome (6), Liliputing (20), Public Domain Review (100).
- Newly added, independently parsed publisher search feeds: The Digital Bits (73), The Register (100), Jeff Geerling (13), Time Extension (100), NASA (100).
- Addison Independent direct RSS returned 10 parsed entries. Android Police, GitHub Blog, Collider, TV Insider and The Week now use independently parsed direct feeds; prior URL preferences migrate to the new direct URL. Their old or independently tested alternate public search remains available if the publisher feed fails.
- General feed excludes dedicated Canada/business/finance/sports publisher pools; opt-in topic tabs remain available. Ordinary reporting may still cover economics or sports as part of general news.
- Feed origin and actual transport are distinct: saved records retain configured origin so disabling a single publisher works even if a search fallback supplied its headlines. Global Google News switch disables Google-routed feeds; direct feeds remain independently controllable.

## Every masthead publisher

| Publisher | Headline transport | First configured endpoint probe | Verified alternate search probe |
|---|---|---|---|
| New York Times (nytimes.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| USA Today (usatoday.com) | Google News publisher search | 100 parsed | 100 parsed |
| Associated Press (apnews.com) | Google News publisher search | 100 parsed | Not separately tested |
| Reuters (reuters.com) | Google News publisher search | 100 parsed | Not separately tested |
| NPR News (npr.org) | Publisher RSS | 10 parsed | 100 parsed |
| NBC News (nbcnews.com) | Publisher RSS | 25 parsed | 100 parsed |
| ABC News (abcnews.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 1 parsed |
| CBS News (cbsnews.com) | Publisher RSS | 30 parsed | 100 parsed |
| PBS News (pbs.org) | Publisher RSS | 20 parsed | 100 parsed |
| The Week (theweek.com) | Publisher RSS | 50 parsed | 100 parsed |
| The Guardian World (theguardian.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| BBC News (bbc.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| ProPublica (propublica.org) | Publisher RSS | 20 parsed | 100 parsed |
| RumorGuard (rumorguard.org) | Google News publisher search | 11 parsed | 2 parsed |
| Addison Independent (addisonindependent.com) | Publisher RSS | 10 parsed | 100 parsed |
| VTDigger (vtdigger.org) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| Seven Days (sevendaysvt.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| Burlington Free Press (burlingtonfreepress.com) | Google News publisher search | 100 parsed | Not separately tested |
| Vermont Public (vermontpublic.org) | Google News publisher search | 100 parsed | 100 parsed |
| WCAX (wcax.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| NBC5 Vermont (mynbc5.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| Fangoria (fangoria.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 100 parsed |
| Rue Morgue (rue-morgue.com) | Publisher RSS | Unavailable in audit: <urlopen error timed out> | 84 parsed |
| Bloody Disgusting (bloody-disgusting.com) | Google News publisher search | 100 parsed | Not separately tested |
| Dread Central (dreadcentral.com) | Google News publisher search | 100 parsed | Not separately tested |
| Shudder (shudder.com) | Google News publisher search | 100 parsed | Not separately tested |
| Collider (collider.com) | Publisher RSS | 10 parsed | 100 parsed |
| IndieWire (indiewire.com) | Publisher RSS | 12 parsed | 100 parsed |
| The Digital Bits (thedigitalbits.com) | Google News publisher search | 73 parsed | 73 parsed |
| TV Insider (tvinsider.com) | Publisher RSS | 30 parsed | 100 parsed |
| Android Authority (androidauthority.com) | Publisher RSS | 80 parsed | Not separately tested |
| Android Police (androidpolice.com) | Publisher RSS | 10 parsed | 100 parsed |
| The Verge (theverge.com) | Publisher RSS | 10 parsed | Not separately tested |
| SammyFans (sammyfans.com) | Google News publisher search | 100 parsed | Not separately tested |
| 9to5Google (9to5google.com) | Publisher RSS | 100 parsed | 100 parsed |
| XDA Developers (xda-developers.com) | Google News publisher search | 100 parsed | Not separately tested |
| Ars Technica (arstechnica.com) | Publisher RSS | Not independently fetched in this pass | Not separately tested |
| Hackaday (hackaday.com) | Publisher RSS | 7 parsed | Not separately tested |
| The Register (theregister.com) | Google News publisher search | 100 parsed | 100 parsed |
| ServeTheHome (servethehome.com) | Publisher RSS | 6 parsed | 100 parsed |
| Jeff Geerling (jeffgeerling.com) | Google News publisher search | 13 parsed | 13 parsed |
| selfh.st (selfh.st) | Publisher RSS | 25 parsed | Not separately tested |
| Time Extension (timeextension.com) | Google News publisher search | 100 parsed | 100 parsed |
| Liliputing (liliputing.com) | Publisher RSS | 20 parsed | 12 parsed |
| Polygon (polygon.com) | Google News publisher search | 100 parsed | Not separately tested |
| GitHub Blog (github.blog) | Publisher RSS | 10 parsed | 66 parsed |
| Mental Floss (mentalfloss.com) | Publisher RSS | 74 parsed | 100 parsed |
| Smithsonian History (smithsonianmag.com) | Publisher RSS | 21 parsed | 100 parsed |
| Public Domain Review (publicdomainreview.org) | Publisher RSS | 100 parsed | 11 parsed |
| NASA (nasa.gov) | Google News publisher search | 100 parsed | 100 parsed |

## Entire configured feed catalog (duplicates across topics are intentional)

| Feed | Topics | Delivery | Audit |
|---|---|---|---|
| cbc_top | TOP, LATEST | Publisher RSS (disabled default) | Unavailable in audit: HTTP Error 403: Forbidden |
| global_top | TOP, LATEST | Publisher RSS (disabled default) | 10 parsed |
| nyt_top | TOP, LATEST, US | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| bbc_top | TOP, LATEST | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| cnbc_top | BUSINESS, FINANCE | Publisher RSS | 30 parsed |
| fox_top | TOP, LATEST, US | Publisher RSS | Not independently fetched in this pass |
| politico_playbook | TOP, US | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| abc_top | TOP, LATEST, US | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| aljazeera_top | TOP, LATEST, WORLD | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| japan_times_top | TOP, LATEST, WORLD | Publisher RSS | 30 parsed |
| scmp_asia | TOP, LATEST, WORLD | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| cna_top | TOP, LATEST | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dw_top | TOP, LATEST, WORLD | Publisher RSS | 122 parsed |
| france24_top | TOP, LATEST, WORLD | Publisher RSS | 24 parsed |
| lemonde_world | WORLD | Publisher RSS | 20 parsed |
| lemonde_europe | WORLD | Publisher RSS | 20 parsed |
| cbc_canada | CANADA | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| global_canada | CANADA | Publisher RSS | 10 parsed |
| cbc_bc | VANCOUVER, BC | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| global_bc | VANCOUVER, BC | Publisher RSS | 10 parsed |
| bbc_world | WORLD | Publisher RSS | Not independently fetched in this pass |
| guardian_world | WORLD | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| nyt_world | WORLD | Publisher RSS | Unavailable in audit: HTTP Error 403: Forbidden |
| cnbc_world | BUSINESS, FINANCE | Publisher RSS | 30 parsed |
| cbc_world | CANADA | Publisher RSS | Unavailable in audit: HTTP Error 403: Forbidden |
| abc_world | WORLD | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| investing_all | BUSINESS | Publisher RSS | 10 parsed |
| cnbc_business | BUSINESS | Publisher RSS | 30 parsed |
| bbc_business | BUSINESS | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| cbc_business | BUSINESS | Publisher RSS | Unavailable in audit: HTTP Error 403: Forbidden |
| ars_technica | TECHNOLOGY | Publisher RSS | Not independently fetched in this pass |
| the_verge | TECHNOLOGY | Publisher RSS | 10 parsed |
| gizmodo | TECHNOLOGY | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| hacker_news | TECHNOLOGY | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| slashdot | TECHNOLOGY | Publisher RSS | Not independently fetched in this pass |
| bbc_tech | TECHNOLOGY | Publisher RSS | 21 parsed |
| cbc_tech | CANADA | Publisher RSS | Unavailable in audit: HTTP Error 403: Forbidden |
| bbc_science | SCIENCE | Publisher RSS | 41 parsed |
| ars_science | SCIENCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| bbc_entertainment | ENTERTAINMENT | Publisher RSS | 20 parsed |
| abc_entertainment | ENTERTAINMENT | Publisher RSS | 25 parsed |
| cbc_sports | SPORTS | Publisher RSS | Unavailable in audit: HTTP Error 403: Forbidden |
| abc_sports | SPORTS | Publisher RSS | 25 parsed |
| npr_news | TOP, LATEST, WORLD, US | Publisher RSS | 10 parsed |
| pbs_news | TOP, US, LATEST | Publisher RSS | 20 parsed |
| npr_politics | POLITICS | Publisher RSS | 10 parsed |
| pbs_politics | POLITICS | Publisher RSS | 20 parsed |
| guardian_politics | POLITICS | Publisher RSS | 21 parsed |
| nyt_politics | POLITICS | Publisher RSS | Unavailable in audit: HTTP Error 403: Forbidden |
| fortune_business | BUSINESS, FINANCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| ft_news | BUSINESS, FINANCE | Publisher RSS | 25 parsed |
| wsj_markets | FINANCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| marketwatch_top | FINANCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| bloomberg_markets | BUSINESS, FINANCE | Publisher RSS | 20 parsed |
| wired_tech | TECHNOLOGY | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| wired_science | SCIENCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| techcrunch | TECHNOLOGY, BUSINESS | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| ieee_spectrum | TECHNOLOGY | Publisher RSS | 30 parsed |
| science_news | SCIENCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| scientific_american | SCIENCE | Publisher RSS | 50 parsed |
| phys_org | SCIENCE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| nature_news | SCIENCE | Publisher RSS | Unavailable in audit: HTTP Error 503: Service Unavailable |
| guardian_lifestyle | LIFESTYLE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| architectural_digest | LIFESTYLE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| vogue | LIFESTYLE | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| variety | ENTERTAINMENT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| hollywood_reporter | ENTERTAINMENT | Publisher RSS | 10 parsed |
| deadline | ENTERTAINMENT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| npr_culture | ENTERTAINMENT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| guardian_culture | ENTERTAINMENT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| cna_world | WORLD | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_addison | ADDISON, VERMONT | Publisher RSS | 10 parsed |
| dispatch_vtdigger | VERMONT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_vtpublic | VERMONT | Google News publisher search | 100 parsed |
| dispatch_sevendays | VERMONT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_wcax | VERMONT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_nbc5 | VERMONT | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_bfp | VERMONT | Google News publisher search | 100 parsed |
| dispatch_middlebury | ADDISON | Google News publisher search | 67 parsed |
| dispatch_fangoria | HORROR | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_ruemorgue | HORROR | Publisher RSS | Unavailable in audit: <urlopen error timed out> |
| dispatch_bloody | HORROR | Google News publisher search | 100 parsed |
| dispatch_dread | HORROR | Google News publisher search | 100 parsed |
| dispatch_shudder | HORROR | Google News publisher search | 100 parsed |
| dispatch_androidauthority | TECHNOLOGY | Publisher RSS | 80 parsed |
| dispatch_selfhst | TECHNOLOGY | Publisher RSS | 25 parsed |
| dispatch_hackaday | TECHNOLOGY | Publisher RSS | 7 parsed |
| dispatch_androidpolice | TECHNOLOGY | Publisher RSS | 10 parsed |
| dispatch_sammyfans | TECHNOLOGY | Google News publisher search | 100 parsed |
| dispatch_xda | TECHNOLOGY | Google News publisher search | 100 parsed |
| dispatch_github | TECHNOLOGY | Publisher RSS | 10 parsed |
| dispatch_collider | ENTERTAINMENT | Publisher RSS | 10 parsed |
| dispatch_polygon | ENTERTAINMENT, TECHNOLOGY | Google News publisher search | 100 parsed |
| dispatch_tvinsider | ENTERTAINMENT | Publisher RSS | 30 parsed |
| dispatch_theweek | TOP, US, WORLD | Publisher RSS | 50 parsed |
| dispatch_reuters | TOP, US, WORLD | Google News publisher search | 100 parsed |
| dispatch_ap | TOP, US, WORLD | Google News publisher search | 100 parsed |
| dispatch_usatoday | TOP, US | Google News publisher search | 100 parsed |
| dispatch_nbc | US, TOP | Publisher RSS | 25 parsed |
| dispatch_guardian_us | TOP, US | Publisher RSS | 33 parsed |
| dispatch_mentalfloss | HISTORY, SCIENCE | Publisher RSS | 74 parsed |
| dispatch_smithsonian | HISTORY | Publisher RSS | 21 parsed |
| dispatch_rumorguard | TOP, HISTORY | Google News publisher search | 11 parsed |
| dispatch_cbs | TOP, US, LATEST | Publisher RSS | 30 parsed |
| dispatch_propublica | TOP, US | Publisher RSS | 20 parsed |
| dispatch_indiewire | ENTERTAINMENT | Publisher RSS | 12 parsed |
| dispatch_digitalbits | ENTERTAINMENT | Google News publisher search | 73 parsed |
| dispatch_9to5google | TECHNOLOGY | Publisher RSS | 100 parsed |
| dispatch_register | TECHNOLOGY | Google News publisher search | 100 parsed |
| dispatch_servethehome | TECHNOLOGY | Publisher RSS | 6 parsed |
| dispatch_jeffgeerling | TECHNOLOGY | Google News publisher search | 13 parsed |
| dispatch_timeextension | TECHNOLOGY, ENTERTAINMENT | Google News publisher search | 100 parsed |
| dispatch_liliputing | TECHNOLOGY | Publisher RSS | 20 parsed |
| dispatch_publicdomainreview | HISTORY | Publisher RSS | 100 parsed |
| dispatch_nasa | SCIENCE | Google News publisher search | 100 parsed |

## Release-candidate validation

Fresh public headline fetch: 11 visible topics refreshed. TOP had 60 headlines from 19 domains (18 configured feed routes succeeded during the run); U.S. 60; Addison County 17 from two actual feeds (Addison Independent and Middlebury Campus); Vermont 51 from six; Horror 40; History 31; Technology 60; Film/TV 60; Science 57; World 60; Latest 60. Unavailable sources are labelled individually; publishing a topic does not claim all its sources succeeded. Date stamps reflect real retrieval. Same-feed recovery from another topic preserves actual timestamps and does not add unassigned sources.

Validation commands: `npm test` (203 tests), `python -m unittest discover -s tests -p 'test_*.py'` (25 tests), `npm run build:docs`. Real Chromium mobile-size render: `CHROME=/path/to/chromium NODE_PATH=/path/to/playwright/node_modules node tests/dispatches-mobile-browser.cjs`. This uses generated snapshots, 50 link entries (33 direct/17 search), six visible topic tabs and no external RSS requests.

Remote Pages deployment and owner's Samsung verification are not part of this isolated branch.
