# Ep13 — Can a Quantum Computer Break the Internet? — SCRIPT

Voice: Kokoro af_heart, en-us, speed 0.95. 53 lines, 1327 words. TTS spellings (R S A, M I T, A E S, nist, ossifridge, Deloyt) in lines_say.json; the text below is the on-screen/SRT text.
Built per EVRIM AĞACI LESSONS: opens inside a concrete scene + paradox (Bitcoin falls >1/10 in a day "because of a computer that doesn't exist yet"; nothing hacked, yet everyone changes locks), 4-part promise answered in the payoff; one big question → six chapters, each with a spoken hook and a reveal that raises the next question; two myths corrected openly ("tries every answer at once"; "will break all encryption"); warm guide (Kip the key); CTA only at the end; no next-episode tease.


## Cold open

- `c0_1` On the third of December, Bitcoin lost more than a tenth of its value in a single day. Its lowest price in over two years. And the reason was a computer that doesn't exist yet.
- `c0_2` The night before, America's National Security Agency told the people who run its most sensitive systems to switch to new encryption, immediately. And eight tech giants, from Apple to Google to Microsoft, publicly backed the switch.
- `c0_3` Nothing had been hacked. Officials even said there is no immediate, widespread threat. So why is the whole internet suddenly rushing to change its locks?
- `c0_4` Because almost everything you do online, your bank, your messages, your passwords, is protected by a lock made of math. And one day, a quantum computer could pick it.
- `c0_5` By the end of this video, you'll know how that lock works, how a quantum computer would pick it, how close that machine really is, and why your secrets might be stolen today, to be read tomorrow.
- `c0_6` So, can a quantum computer break the internet?

## Chapter 1 — A lock made of primes

- `c1_1` Chapter one. A lock made of primes.
- `c1_1h` Here's a puzzle a child can make, and the world's fastest computers can't undo.
- `c1_2` Take two prime numbers: seven and thirteen. Multiply them: ninety-one. Easy. Now go backwards. Which two primes make ninety-one? Harder, right? Now imagine the number has six hundred digits.
- `c1_3` That one-way trick is the heart of RSA, a lock invented in nineteen seventy-seven by three researchers at MIT: Ron Rivest, Adi Shamir and Leonard Adleman. Anyone can lock a message with the big number. Only the person who knows the two primes can open it.
- `c1_4` That same year, Scientific American printed a challenge: a hundred dollars to anyone who could split a hundred and twenty-nine digit number. Rivest's estimate? About forty quadrillion years.
- `c1_5` It took seventeen. In nineteen ninety-four, more than six hundred volunteers linked about sixteen hundred computers, and out came the secret message: the magic words are squeamish ossifrage.
- `c1_6` So the locks got bigger. In twenty twenty, a team split a two hundred and fifty digit number. It took about twenty-seven hundred years of computer time. Today's locks use numbers with six hundred and seventeen digits.
- `c1_7` Hopeless, for an ordinary computer. But in that same year, nineteen ninety-four, a mathematician found a way to cheat.

## Chapter 2 — The shortcut

- `c2_1` Chapter two. The shortcut.
- `c2_1h` What if a computer didn't have to try the answers one by one?
- `c2_2` In nineteen ninety-four, Peter Shor, at Bell Labs, showed that a quantum computer could split those giant numbers. Not in quadrillions of years. In days.
- `c2_3` Now, here's a myth you've probably heard: a quantum computer tries every answer at the same time. It doesn't. If it did, you would just read out one random answer, and almost every answer is wrong.
- `c2_4` The real trick is interference. A qubit isn't simply a zero or a one. It carries something like a wave. And waves can add up, or cancel out, like noise-cancelling headphones.
- `c2_5` Shor's algorithm turns the puzzle into a hunt for a hidden rhythm, a pattern that repeats. The wrong answers cancel each other out. The right rhythm grows louder, until it's the one you're almost sure to see. And from that rhythm, the two primes fall out.
- `c2_6` So if this trick has been known for over thirty years, why hasn't anyone used it?

## Chapter 3 — How close is it?

- `c3_1` Chapter three. How close is it?
- `c3_1h` Writing the recipe was easy. Building the oven is the hard part.
- `c3_2` Qubits are fragile. A little heat, a stray vibration, and the wave falls apart. So many quantum chips are kept colder than outer space, just a few hundredths of a degree above absolute zero.
- `c3_3` In twenty twenty-four, Google's Willow chip, with a hundred and five qubits, finished a special test in under five minutes. A top supercomputer would need ten septillion years. Impressive. But that test wasn't breaking codes.
- `c3_4` To break today's locks, you'd need far more. In twenty twelve, the estimate was about a billion qubits. In twenty nineteen, twenty million. In twenty twenty-five, Google researchers showed it could be done with under one million, running for about a week.
- `c3_5` Today's best machines have only about a hundred to a thousand good qubits. So the machine doesn't exist yet. But notice something. The target keeps moving towards us.
- `c3_6` And no one has publicly broken a real lock this way. So why the rush, right now?

## Chapter 4 — Steal now, read later

- `c4_1` Chapter four. Steal now, read later.
- `c4_1h` What if someone is already stealing your secrets, and just waiting to open them?
- `c4_2` Every second, encrypted messages fly across the internet. Anyone who taps a cable can copy them. Today, all they get is noise.
- `c4_3` But America's security agencies warn that attackers may be collecting encrypted data right now, to break it later, once the machine arrives. They call it: harvest now, decrypt later.
- `c4_4` So the real deadline isn't the day a quantum computer is switched on. Medical records, state secrets and business plans have to stay secret for decades. Stolen today, they're already at risk.
- `c4_5` That's why the clock is ticking. America's standards agency, NIST, plans to retire the old locks after twenty thirty, and ban them after twenty thirty-five. The European Union wants its most critical systems switched by the end of twenty thirty. Google has set itself twenty twenty-nine.
- `c4_6` And there's one kind of money that can't simply wait and see.

## Chapter 5 — Why Bitcoin panicked

- `c5_1` Chapter five. Why Bitcoin panicked.
- `c5_1h` Bitcoin has no bank and no password reset. So who decides whose coins are whose?
- `c5_2` The math does. Every bitcoin is locked with a signature built on elliptic curves. And Shor's trick breaks elliptic curves too.
- `c5_3` You own coins because you hold a private key. But your public key can end up on the ledger, for anyone to read. And a big enough quantum computer could work backwards from it, to the private key.
- `c5_4` A few years ago, researchers at Deloitte estimated that about a quarter of all bitcoin, some four million coins, sat in addresses whose public keys were already visible.
- `c5_5` Bitcoin can switch to new signatures, but only if its users agree, and owners move their coins. That could take years. So when the warning came, many sellers didn't wait. Some analysts also point to weeks of selling that came before.
- `c5_6` But here's the good news. The new locks already exist.

## Chapter 6 — The new locks

- `c6_1` Chapter six. The new locks.
- `c6_1h` Myth number two: quantum computers will break all encryption. They won't.
- `c6_2` The lock that scrambles your actual data, called AES, barely notices. NIST says it will stay secure for decades. The weak spot is the handshake, the moment two computers agree on a secret key.
- `c6_3` So in August twenty twenty-four, NIST published three new standards. Instead of primes, they hide the key in a maze of points in hundreds of dimensions, or in long chains of hashes. Puzzles that, as far as anyone knows, even a quantum computer can't shortcut.
- `c6_4` And the switch has already started. By December twenty twenty-five, more than half of all human web traffic through Cloudflare was protected by post-quantum encryption. You may be using it right now, without noticing.
- `c6_5` The hard part isn't the math. It's the plumbing. Billions of devices, bank cards and old systems all have to be upgraded, before the machine arrives.

## Payoff + end card

- `c7_1` So, can a quantum computer break the internet?
- `c7_2` Not today. Our locks rest on a puzzle ordinary computers can't solve: splitting a giant number back into its primes.
- `c7_3` A quantum computer wouldn't try every answer. It would let the wrong answers cancel out, until the hidden rhythm appears. The machine to do it would need under a million qubits. The best today have about a thousand.
- `c7_4` That's how a computer that doesn't exist yet could shake Bitcoin. In security, the future arrives early. Whatever is stolen today can be read tomorrow. So the race isn't to stop the machine. It's to change every lock on Earth, before it's built.
- `c7_5` If you learned something today, give this video a like and subscribe to Whyverse. And for shorter stories, find us on Instagram and TikTok.
