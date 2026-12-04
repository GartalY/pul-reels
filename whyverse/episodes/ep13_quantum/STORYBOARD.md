# Ep13 — STORYBOARD (ISOMETRIC look; built from the shot list in film/ch*.js)

Look: a night-time isometric toy world — every object is a block with three shaded faces, words sit on extruded blocks, drifting iso grid, stars. Guide: KIP, a little gold key (lip-synced, blinks, points/cheers/worries/shrugs). Quantum = violet; old locks = gold; new locks = teal; danger = coral/red. Every shot has a source tag where it shows a number. Pace: a new element every ~1–2 s, sound on every hit (events.js).

## ch0.js — Cold open — Thursday: Bitcoin loses more than a tenth in a day, lowest in 2+ years, because of a computer that doesn't exist yet · the NSA: switch encryption immediately; 8 tech giants back it · nothing hacked, "no immediate, widespread threat" — so why the rush? · everything online sits behind a lock made of math; a quantum computer could pick it · 4 promises · CAN A QUANTUM COMPUTER BREAK THE INTERNET?

- S1 — Thursday: Bitcoin falls more than a tenth, lowest in 2+ years… because of a computer that doesn't exist yet
- S2 — the NSA: switch to new encryption, immediately; 8 tech giants back it
- S3 — nothing hacked, "no immediate, widespread threat" … so why is everyone changing locks?
- S4 — bank, messages, passwords → all behind a lock made of math → a quantum computer could pick it
- S5 — four promises
- S6 — Kip asks the big question
- TITLE

## ch1.js — Chapter 1 — A lock made of primes: 7 × 13 = 91 is easy, 91 = ? × ? is harder, now 600 digits · RSA 1977 (Rivest, Shamir, Adleman, MIT): anyone can lock with the big number, only the primes open it · Scientific American 1977: $100, a 129-digit number, ≈ 40 quadrillion years · it took 17 (1994: 600+ volunteers, ~1,600 machines, "the magic words are squeamish ossifrage") · locks got bigger: 250 digits in 2020 = ~2,700 years of computer time; today 617 digits · hopeless for ordinary computers… but in 1994 a mathematician found a way to cheat.

- S1 — 7 × 13 = 91 (easy) · 91 = ? × ? (harder) · now 600 digits
- S2 — RSA, 1977, MIT: Rivest, Shamir, Adleman · anyone can lock with the big number · only the primes open it
- S3 — Scientific American, Aug 1977: $100 for a 129-digit number · Rivest: ≈ 40 quadrillion years
- S4 — it took 17 · 1994: 600+ volunteers, ~1,600 computers · "the magic words are squeamish ossifrage"
- S5 — locks got bigger: 129 → 250 digits (2020, ~2,700 years of computer time) → 617 digits today
- S6 — hopeless for an ordinary computer… but in 1994 a mathematician found a way to cheat

## ch2.js — Chapter 2 — The shortcut: Peter Shor, Bell Labs, 1994: a quantum computer could split those numbers — in days, not quadrillions of years · MYTH: "tries every answer at once" — you'd read one random (wrong) answer · the trick is interference: waves add up or cancel out (noise-cancelling headphones) · Shor = a hunt for a hidden rhythm: wrong answers cancel, the right rhythm grows louder, the primes fall out · known for 30+ years — so why hasn't anyone used it?

- S1 — Peter Shor, Bell Labs, 1994 → quadrillions of years ✗ → days
- S2 — MYTH: tries every answer at once ✗ → you'd read out one random answer (almost always wrong)
- S3 — interference: a qubit carries a wave; waves add up, or cancel out (noise-cancelling headphones)
- S4 — Shor: a hunt for a hidden rhythm · wrong answers cancel, the right rhythm grows louder · the primes fall out
- S5 — known for 30+ years… so why hasn't anyone used it?

## ch3.js — Chapter 3 — How close is it? Qubits are fragile (heat, vibration → the wave falls apart) → kept colder than outer space, a few hundredths of a degree above absolute zero · Google Willow (2024): 105 qubits, a special test in under 5 min vs 10 septillion years — not code-breaking · qubits needed for RSA-2048: ~1 billion (2012) → 20 million (2019) → under 1 million for about a week (2025) · today: ~100–1,000 good qubits · the target keeps moving towards us · no one has publicly broken a real lock — so why the rush now?

- S1 — fragile: heat, vibration → the wave falls apart → colder than outer space (≈ 0.025 K)
- S2 — Google Willow, 2024: 105 qubits · a special test: under 5 minutes vs 10 septillion years · not code-breaking
- S3 — qubits needed to break RSA-2048: ~1 billion (2012) → 20 million (2019) → under 1 million, ~1 week (2025)
- S4 — today's best: ~100–1,000 good qubits · the machine doesn't exist yet · but the target keeps moving towards us
- S5 — no one has publicly broken a real lock this way… so why the rush, right now?

## ch4.js — Chapter 4 — Steal now, read later: encrypted messages cross the internet every second; anyone who taps a cable can copy them — today just noise · US security agencies: attackers may collect encrypted data now to break it later — "harvest now, decrypt later" · so the deadline isn't Q-Day: medical records, state secrets, business plans must stay secret for decades → stolen today = already at risk · the clock: NIST retire after 2030, ban after 2035; EU critical systems by end of 2030; Google 2029 · one kind of money can't wait and see.

- S1 — packets fly through an undersea cable · a tap copies them · today: noise
- S2 — harvest now, decrypt later: crates pile up · years pass · the machine arrives → the crates open
- S3 — the deadline isn't the day it's switched on: secrets that must stay secret for decades → at risk already
- S4 — the clock: NIST retire after 2030, ban after 2035 · EU critical systems by end of 2030 · Google 2029
- S5 — one kind of money can't simply wait and see (a coin rolls in)

## ch5.js — Chapter 5 — Why Bitcoin panicked: no bank, no password reset — the math decides · every bitcoin is locked with an elliptic-curve signature, and Shor's trick breaks elliptic curves too · private key (yours) vs public key (can end up on the ledger) → a big enough quantum computer could work back to the private key · Deloitte: ~1/4 of all bitcoin (~4 million coins) in addresses with visible public keys · switching needs agreement and owners moving coins: years · the warning → sellers didn't wait (+ weeks of selling before) · the good news: the new locks already exist.

- S1 — the math decides: an elliptic-curve signature locks every coin · Shor's trick breaks it too
- S2 — private key (yours) · public key on the ledger · a quantum computer works backwards to the private key
- S3 — Deloitte: about a quarter of all bitcoin (≈ 4 million coins) sat in addresses whose public keys were visible
- S4 — switching needs agreement + owners moving coins (years) · the warning → sellers didn't wait · + weeks of selling before
- S5 — the good news: the new locks already exist

## ch6.js — Chapter 6 — The new locks: MYTH 2 "quantum computers will break all encryption" ✗ · AES (the data lock) barely notices — NIST: secure for decades · the weak spot = the handshake (agreeing on a secret key) · Aug 2024: NIST's 3 new standards — a maze of points in hundreds of dimensions (lattices) or chains of hashes; no known quantum shortcut · by Dec 2025 more than half of human web traffic through Cloudflare was post-quantum · the hard part is the plumbing: billions of devices, bank cards and old systems to upgrade before the machine arrives.

- S1 — AES (the data lock) barely notices · the weak spot is the handshake
- S2 — Aug 2024: NIST's 3 new standards · a maze of points in hundreds of dimensions · chains of hashes · no quantum shortcut (as far as anyone knows)
- S3 — the switch has started: Cloudflare, post-quantum share of human web traffic 29 % (Jan 2025) → 52 % (Dec 2025)
- S4 — the plumbing: billions of devices, bank cards and old systems → upgraded in waves, before the machine arrives

## ch7.js — Payoff + end card — can a quantum computer break the internet? Not today: our locks rest on splitting a giant number into its primes · a quantum computer would let the wrong answers cancel until the hidden rhythm appears; it would need under a million qubits, the best today have about a thousand · that's how a computer that doesn't exist yet could shake Bitcoin: in security the future arrives early — stolen today, read tomorrow · the race: change every lock on Earth before it's built · CTA end card.

- S1 — the question again
- S2 — not today: the locks rest on splitting a giant number into its primes
- S3 — a quantum computer: wrong answers cancel, the rhythm appears · needs < 1 million qubits, the best today ~1,000
- S4 — the future arrives early · stolen today, read tomorrow · the race: change every lock on Earth before it's built
- S5 — END CARD

## chars.js — Ep13 characters. Guide = KIP, a little gold key: round bow with a face (lip-synced mouth, blinks), a shaft with teeth, two thin arms. Gestures: idle, point, cheer, shrug, worry, wave, think. People = toy figurines (capsule body + round head).

