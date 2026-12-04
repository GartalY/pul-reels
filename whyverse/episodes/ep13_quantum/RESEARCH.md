# Ep13 — Can a Quantum Computer Break the Internet? — RESEARCH (every number with its source)

Research run Sat 5 Dec 2026 ~00:30–01:00 Baku. Each fact checked in 2 sources where possible; wording notes in *italics*.

## The fresh hook (3 Dec 2026)
| fact | sources |
|---|---|
| Bitcoin fell to its lowest level in more than two years on Thu 3 Dec 2026 (~$50,700–51,600) | Forbes Digital Assets 3 Dec 2026 "Bitcoin Falls To Lowest Since 2024 As Quantum Fears Roil Markets" (https://www.forbes.com/sites/digital-assets/2026/12/03/bitcoin-falls-to-lowest-since-2024-as-quantum-fears-roil-markets/) · Euronews via Yahoo Finance 3 Dec 2026 (https://finance.yahoo.com/markets/crypto/articles/bitcoin-plunges-two-low-nsa-113831924.html) |
| One-day fall "more than a tenth": ~12 % in 24 h by early afternoon (Euronews), nearly 14 % on the day (Reuters 3 Dec via Virginia Business / The Standard HK, checked by the 4 Dec trend scout + daily Short) | Yahoo/Euronews; Reuters (whyverse/trends/2026-12-04.md, shorts/2026-12-04_bitcoin-quantum-crash/NOTES.md). *Said "more than a tenth" — true for both figures.* |
| NSA (Wed 2 Dec) told owners/operators/vendors of US national security systems to "immediately accelerate" the move to post-quantum cryptography | Yahoo/Euronews; Forbes |
| Joint NSA / ONCD / CISA statement: the advances "do not present an immediate and widespread threat to that cryptography" | Yahoo/Euronews; Al Jazeera 3 Dec (trend scout) |
| Eight companies backed the guidance: Amazon, Anthropic, Apple, Cloudflare, Google, Microsoft, OpenAI, Oracle | Yahoo/Euronews; Forbes. *Named on screen as 8 company tiles without logos; voice says "from Apple to Google to Microsoft". Anthropic only listed (we use Claude — no highlight).* |
| Nothing was reported hacked; no public attack on RSA-2048 disclosed | Yahoo/Euronews ("No such attack has been publicly disclosed") |
| Some analysts blamed weeks of selling too (US spot Bitcoin ETF outflows $6.8 bn in 30 days) | Forbes (Markus Thielen, 10x Research) |

## Chapter 1 — RSA, the prime lock
| fact | sources |
|---|---|
| RSA invented 1977 by Ron Rivest, Adi Shamir, Leonard Adleman at MIT | MIT News 2011 "Rivest unlocks cryptography's past" (https://news.mit.edu/2011/rivest-unlocks-cryptographys-past-looks-toward-future) · Wikipedia "The Magic Words are Squeamish Ossifrage" |
| 7 × 13 = 91 (worked example) | arithmetic |
| Aug 1977 Martin Gardner, Scientific American: $100 to factor a 129-digit number (RSA-129); Rivest's estimate ≈ 40 quadrillion years | MIT News 2011 · Wikipedia (Squeamish Ossifrage) |
| Solved 17 years later (1993–94) by 600+ volunteers, ~1,600 machines; message "The magic words are squeamish ossifrage" | MIT News 2011 ("about 600 volunteers", "17 years later") · Wikipedia (">600 volunteers… about 1,600 machines") |
| RSA-250 (250 digits, 829 bits) factored Feb 2020, ≈ 2,700 years of computer-core time | UC San Diego CSE news 12 Mar 2020 (https://cse.ucsd.edu/node/2053) · Schneier on Security Apr 2020 (search result title) |
| RSA-2048 = 617 decimal digits | arithmetic: 2048 × log10(2) = 616.5 → 617 digits |

## Chapter 2 — Shor's shortcut
| fact | sources |
|---|---|
| Peter Shor, Bell Labs (Murray Hill), 1994: quantum algorithm for factoring; could break RSA | historyofinformation.com (Shor's algorithm entry) · phys.org 2012 ("developed by Peter Shor in 1994") |
| "In days": Google 2025 estimate ≈ one week of runtime | Google Security Blog 23 May 2025 (Gidney & Schmieg) — *said "in days", not "seconds"* |
| Myth: "tries every answer at once" — with an equal superposition "you'll just see and read a random answer"; the trick is interference, wrong contributions cancel, right ones reinforce | Scott Aaronson, Quanta Magazine 8 Jun 2021 "Why Is Quantum Computing So Hard to Explain?" (https://quantamagazine.org/why-is-quantum-computing-so-hard-to-explain-20210608) |
| Shor = period finding (hidden repeating pattern) → factors | standard description of Shor's algorithm (Quantum Fourier Transform period finding); *schematic on screen* |

## Chapter 3 — How close?
| fact | sources |
|---|---|
| Superconducting qubits run at ~25 mK in dilution refrigerators, "colder than outer space" | IBM Research blog "Goldeneye cryogenic concept system" · IBM Think / Live Science ("nearly 200 times colder than deep space") |
| Google Willow (9 Dec 2024): 105 qubits; benchmark (random circuit sampling) < 5 min vs 10 septillion years on a leading supercomputer | Google blog "Meet Willow" (https://blog.google/technology/research/google-willow-quantum-chip/) · Tom's Hardware / Fortune 11 Dec 2024 (search titles) |
| RSA-2048 resource estimates: ~1 billion physical qubits (2012), 20 million (2019), under 1 million noisy qubits for about a week (May 2025) | Google Security Blog 23 May 2025 "Tracking the cost of quantum factoring" · arXiv 2505.15917 (Gidney, "How to factor 2048 bit RSA integers with less than a million noisy qubits") |
| Today's machines with relevant error rates: about 100 to 1,000 qubits | Google Security Blog 23 May 2025 |

## Chapter 4 — Harvest now, decrypt later
| fact | sources |
|---|---|
| CISA/NSA/NIST: actors "could be targeting data today that would still require protection in the future", "catch now, break later or harvest now, decrypt later" | Quantum-Readiness factsheet 17 Aug 2023 (https://www.nccoe.nist.gov/sites/default/files/2023-08/quantum-readiness-fact-sheet.pdf) · CISA alert 21 Aug 2023 |
| NIST: quantum-vulnerable algorithms deprecated after 2030, disallowed after 2035 (NIST IR 8547) | Google Security Blog May 2025 (citing NIST IR 8547 draft) · nvlpubs NIST IR 8547 (2026) — *said "plans to retire … after 2030, ban after 2035"* |
| EU roadmap: high-risk systems (critical infrastructure) to PQC by end of 2030 | Yahoo/Euronews 3 Dec 2026 |
| Google: its own migration deadline 2029 (25 Mar 2026) | CyberScoop 25 Mar 2026 (https://cyberscoop.com/google-moves-post-quantum-encryption-timeline-to-2029/) · CoinDesk 28 Mar 2026 (search title) |

## Chapter 5 — Bitcoin
| fact | sources |
|---|---|
| Bitcoin (and Ethereum) sign transactions with elliptic-curve cryptography; RSA and ECC are both Shor-vulnerable | Yahoo/Euronews 3 Dec 2026 · NIST NCCoE PQC FAQ ("could potentially break … RSA and elliptic curve cryptography (ECC)") |
| Exposed public key → could help derive the private key | Yahoo/Euronews 3 Dec 2026 · fxstreet/Deloitte |
| Deloitte: ~25 % of bitcoin in addresses with visible public keys; ≈ 4 million BTC | WEF 2022 "Could quantum computers steal the bitcoins…" (25 %, citing Deloitte) · fxstreet Dec 2019 (Deloitte ≈ 4 million BTC) — *said "a few years ago … about a quarter, some four million coins"* |
| Switching needs agreement + owners moving coins (years) | general; Coinbase CEO "upgrades well underway" (Yahoo/Euronews). *No investment advice.* |

## Chapter 6 — The new locks
| fact | sources |
|---|---|
| AES: "AES 128 will remain secure for decades to come"; Grover gives "little or no advantage" | NIST CSRC PQC FAQ (https://csrc.nist.gov/projects/post-quantum-cryptography/faqs) |
| 13 Aug 2024: NIST's first 3 PQC standards FIPS 203 (ML-KEM), 204 (ML-DSA), 205 (SLH-DSA, hash-based); 203/204 module-lattice | NIST news 13 Aug 2024 (https://www.nist.gov/node/1856616) · NIST CSRC FIPS approval note |
| Cloudflare: post-quantum share of human web traffic 29 % (1 Jan 2025) → 52 % (early Dec 2025) | Cloudflare Radar 2025 Year in Review (https://blog.cloudflare.com/radar-2025-year-in-review/) · heise "half uses quantum protection" (search title) |

## Not used / avoided
- The NSA's "superintelligence companies' findings" and Anthropic's 1 Dec lattice paper: unclear, technical, and Anthropic makes Claude → left out (the episode is about the long-standing quantum threat; the NSA warning is the hook).
- "Bitcoin can be hacked now" / "RSA is broken" — false; said "doesn't exist yet", "no one has publicly broken a real lock this way".
- Exact Bitcoin price, buy/sell advice.
