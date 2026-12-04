// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.25) => L(id).t - d; // a shot that starts just before a line
    const H = (id, w, kind, g = 0.55, pan = 0, n = 0) => hit(Wt(id, w, n), kind, g, pan);
    const Q = (id, w, n = 0) => Wt(id, w, n); // a silent word time (picture only)
    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.15, 'swell', 0.35);
    ev.c0_thu = H('c0_1', 'thursday', 'flip', 0.5); ev.c0_btc = H('c0_1', 'bitcoin', 'coin', 0.6); ev.c0_tenth = H('c0_1', 'tenth', 'drop', 0.55); ev.c0_day = H('c0_1', 'single', 'tick', 0.45);
    ev.c0_lowest = H('c0_1', 'lowest', 'stamp', 0.6); ev.c0_reason = H('c0_1', 'reason', 'whoosh', 0.45); ev.c0_comp = H('c0_1', 'computer', 'shimmer', 0.5); ev.c0_exist = H('c0_1', 'exist', 'pop', 0.55);
    ev.c0_s2 = S('c0_2');
    ev.c0_nsa = H('c0_2', 'national', 'alarm', 0.4); ev.c0_systems = H('c0_2', 'sensitive', 'blip', 0.45); ev.c0_imm = H('c0_2', 'immediately', 'stamp', 0.6);
    ev.c0_eight = H('c0_2', 'eight', 'rain', 0.45); ev.c0_apple = H('c0_2', 'apple', 'pop', 0.5, -0.3); ev.c0_google = H('c0_2', 'google', 'pop', 0.5, 0); ev.c0_ms = H('c0_2', 'microsoft', 'pop', 0.5, 0.3); ev.c0_backed = H('c0_2', 'backed', 'chime', 0.5);
    ev.c0_s3 = S('c0_3');
    ev.c0_nothing = H('c0_3', 'nothing', 'ding', 0.5); ev.c0_noimm = H('c0_3', 'immediate', 'tick', 0.45); ev.c0_why = H('c0_3', 'why', 'boing', 0.45); ev.c0_rush = H('c0_3', 'rushing', 'whoosh', 0.5); ev.c0_locks = H('c0_3', 'locks', 'clank', 0.5);
    ev.c0_s4 = S('c0_4');
    ev.c0_online = H('c0_4', 'online', 'whoosh', 0.4); ev.c0_bank = H('c0_4', 'bank', 'pop', 0.5, -0.3); ev.c0_msg = H('c0_4', 'messages', 'pop', 0.5, 0); ev.c0_pw = H('c0_4', 'passwords', 'pop', 0.5, 0.3);
    ev.c0_math = H('c0_4', 'math', 'stamp', 0.6); ev.c0_qc = H('c0_4', 'quantum', 'shimmer', 0.5); ev.c0_pick = H('c0_4', 'pick', 'click', 0.6);
    ev.c0_s5 = S('c0_5');
    ev.c0_p1 = H('c0_5', 'works', 'pop', 0.6, -0.4); ev.c0_p2 = H('c0_5', 'pick', 'pop', 0.6, -0.15); ev.c0_p3 = H('c0_5', 'close', 'pop', 0.6, 0.15); ev.c0_p4 = H('c0_5', 'stolen', 'pop', 0.6, 0.4);
    ev.c0_s6 = S('c0_6', 0.35); ev.c0_break = H('c0_6', 'break', 'thud', 0.55);
    ev.title0 = L('c0_6').end + 0.35;
    ev.titleWords = ['CAN A', 'QUANTUM COMPUTER', 'BREAK THE', 'INTERNET?'].map((w, i) => ({ w, t: hit(ev.title0 + 0.35 + i * 0.42, 'slam', i === 3 ? 1.0 : 0.6, -0.3 + i * 0.2) }));
    ev.sync_title = ev.titleWords[3].t;
    ev.titleSub = hit(ev.titleWords[3].t + 0.7, 'fwip', 0.4);
    ev.titleBrand = hit(ev.titleWords[3].t + 1.6, 'chime', 0.6);
    ev.titleKip = hit(ev.titleBrand + 0.6, 'boing', 0.35);

    // chapter cards: wipe + number, hook line, card out
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 + 0.05, 'wipe', 0.5); ev[c + '_stamp'] = hit(CH[c].t0 + 0.3, 'slam', 0.75);
      const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45);
      ev[c + '_cardOut'] = h.end + 0.5; hit(ev[c + '_cardOut'] - 0.35, 'wipe', 0.35);
    }
    ev.c1_h = H('c1_1h', 'cant', 'thud', 0.45);
    ev.c2_h = H('c2_1h', 'one', 'tick', 0.45);
    ev.c3_h = H('c3_1h', 'oven', 'clank', 0.45);
    ev.c4_h = H('c4_1h', 'waiting', 'tick', 0.45);
    ev.c5_h = H('c5_1h', 'reset', 'buzz', 0.4);
    ev.c6_h = H('c6_1h', 'wont', 'stamp', 0.5);

    // ===== c1 a lock made of primes =====
    ev.c1_s1 = ev.c1_cardOut - 0.1;
    ev.c1_7 = H('c1_2', 'seven', 'pop', 0.55, -0.3); ev.c1_13 = H('c1_2', 'thirteen', 'pop', 0.55, 0.3); ev.c1_mult = H('c1_2', 'multiply', 'whoosh', 0.45); ev.c1_91 = H('c1_2', 'ninetyone', 'stamp', 0.6);
    ev.c1_easy = H('c1_2', 'easy', 'ding', 0.5); ev.c1_back = H('c1_2', 'backwards', 'rewind', 0.45); ev.c1_which = H('c1_2', 'which', 'tick', 0.45); ev.c1_harder = H('c1_2', 'harder', 'boing', 0.45);
    ev.c1_imagine = H('c1_2', 'imagine', 'whoosh', 0.4); ev.c1_600 = H('c1_2', 'six', 'type', 0.45);
    ev.c1_s2 = S('c1_3');
    ev.c1_rsa = H('c1_3', 'rsa', 'stamp', 0.6); ev.c1_1977 = H('c1_3', 'nineteen', 'flip', 0.5); ev.c1_mit = H('c1_3', 'mit', 'pop', 0.5);
    ev.c1_ron = H('c1_3', 'ron', 'pop', 0.5, -0.3); ev.c1_adi = H('c1_3', 'adi', 'pop', 0.5, 0); ev.c1_len = H('c1_3', 'leonard', 'pop', 0.5, 0.3);
    ev.c1_anyone = H('c1_3', 'anyone', 'click', 0.55); ev.c1_only = H('c1_3', 'only', 'tick', 0.45); ev.c1_open = H('c1_3', 'open', 'chime', 0.5);
    ev.c1_s3 = S('c1_4');
    ev.c1_sciam = H('c1_4', 'scientific', 'flip', 0.5); ev.c1_100 = H('c1_4', 'hundred', 'coin', 0.55); ev.c1_129 = H('c1_4', 'twentynine', 'type', 0.45);
    ev.c1_est = H('c1_4', 'estimate', 'tick', 0.45); ev.c1_40q = H('c1_4', 'forty', 'stamp', 0.6); ev.c1_years = Q('c1_4', 'years');
    ev.c1_s4 = S('c1_5');
    ev.c1_17 = H('c1_5', 'seventeen', 'slam', 0.6); ev.c1_1994 = H('c1_5', 'nineteen', 'flip', 0.5); ev.c1_vol = H('c1_5', 'six', 'rain', 0.45); ev.c1_1600 = H('c1_5', 'sixteen', 'rain', 0.4);
    ev.c1_secret = H('c1_5', 'secret', 'click', 0.55); ev.c1_magic = H('c1_5', 'magic', 'chime', 0.55);
    ev.c1_s5 = S('c1_6');
    ev.c1_bigger = H('c1_6', 'bigger', 'whoosh', 0.45); ev.c1_2020 = H('c1_6', 'twenty', 'flip', 0.5); ev.c1_250 = H('c1_6', 'two', 'pop', 0.5); ev.c1_2700 = H('c1_6', 'twentyseven', 'tick', 0.5);
    ev.c1_today = H('c1_6', 'today', 'whoosh', 0.45); ev.c1_617 = H('c1_6', 'six', 'stamp', 0.6);
    ev.c1_s6 = S('c1_7');
    ev.c1_hope = H('c1_7', 'hopeless', 'drop', 0.5); ev.c1_same = H('c1_7', 'nineteen', 'flip', 0.45); ev.c1_cheat = H('c1_7', 'cheat', 'scratch', 0.5);

    // ===== c2 the shortcut =====
    ev.c2_s1 = ev.c2_cardOut - 0.1;
    ev.c2_shor = H('c2_2', 'peter', 'pop', 0.55); ev.c2_bell = H('c2_2', 'bell', 'bell', 0.4); ev.c2_qc = H('c2_2', 'quantum', 'shimmer', 0.5); ev.c2_split = H('c2_2', 'split', 'crack', 0.5);
    ev.c2_quad = H('c2_2', 'quadrillions', 'drop', 0.5); ev.c2_days = H('c2_2', 'days', 'stamp', 0.6);
    ev.c2_s2 = S('c2_3');
    ev.c2_myth = H('c2_3', 'myth', 'scratch', 0.5); ev.c2_every = H('c2_3', 'every', 'rain', 0.45); ev.c2_doesnt = H('c2_3', 'doesnt', 'stamp', 0.6); ev.c2_random = H('c2_3', 'random', 'blip', 0.5); ev.c2_wrong = H('c2_3', 'wrong', 'buzz', 0.45);
    ev.c2_s3 = S('c2_4');
    ev.c2_inter = H('c2_4', 'interference', 'whoosh', 0.45); ev.c2_qubit = H('c2_4', 'qubit', 'pop', 0.55); ev.c2_zero = H('c2_4', 'zero', 'tick', 0.45); ev.c2_wave = H('c2_4', 'wave', 'swell', 0.4);
    ev.c2_add = H('c2_4', 'add', 'ding', 0.5); ev.c2_cancel = H('c2_4', 'cancel', 'vanish', 0.5); ev.c2_phones = H('c2_4', 'noisecancelling', 'pop', 0.5);
    ev.c2_s4 = S('c2_5');
    ev.c2_rhythm = H('c2_5', 'rhythm', 'note0', 0.5); ev.c2_rep = Q('c2_5', 'repeats'); for (let k = 0; k < 4; k++) hit(ev.c2_rep + k * 0.18, 'note' + (k % 3 + 1), 0.4);
    ev.c2_wrong = H('c2_5', 'wrong', 'vanish', 0.45); ev.c2_right = H('c2_5', 'right', 'swell', 0.4); ev.c2_louder = H('c2_5', 'louder', 'rise', 0.45); ev.c2_sure = H('c2_5', 'sure', 'ding', 0.5);
    ev.c2_fall = H('c2_5', 'primes', 'drop', 0.5); hit(ev.c2_fall + 0.25, 'drop', 0.45, 0.3);
    ev.c2_s5 = S('c2_6');
    ev.c2_30 = H('c2_6', 'thirty', 'flip', 0.5); ev.c2_why = H('c2_6', 'why', 'boing', 0.45);

    // ===== c3 how close is it? =====
    ev.c3_s1 = ev.c3_cardOut - 0.1;
    ev.c3_frag = H('c3_2', 'fragile', 'crack', 0.45); ev.c3_heat = H('c3_2', 'heat', 'sizzle', 0.4); ev.c3_vib = H('c3_2', 'vibration', 'boing', 0.4); ev.c3_apart = H('c3_2', 'apart', 'vanish', 0.5);
    ev.c3_cold = H('c3_2', 'colder', 'ice', 0.5); ev.c3_abs = H('c3_2', 'absolute', 'stamp', 0.55);
    ev.c3_s2 = S('c3_3');
    ev.c3_2024 = H('c3_3', 'twenty', 'flip', 0.45); ev.c3_willow = H('c3_3', 'willow', 'pop', 0.55); ev.c3_105 = H('c3_3', 'hundred', 'tick', 0.45); ev.c3_5min = H('c3_3', 'five', 'ding', 0.5);
    ev.c3_sept = H('c3_3', 'septillion', 'stamp', 0.6); ev.c3_imp = H('c3_3', 'impressive', 'chime', 0.45); ev.c3_wasnt = H('c3_3', 'wasnt', 'scratch', 0.45);
    ev.c3_s3 = S('c3_4');
    ev.c3_far = H('c3_4', 'far', 'whoosh', 0.4); ev.c3_2012 = H('c3_4', 'twelve', 'flip', 0.45); ev.c3_bn = H('c3_4', 'billion', 'stamp', 0.55); ev.c3_2019 = H('c3_4', 'nineteen', 'flip', 0.45); ev.c3_20m = H('c3_4', 'million', 'stamp', 0.5);
    ev.c3_2025 = H('c3_4', 'twentyfive', 'flip', 0.45); ev.c3_1m = H('c3_4', 'one', 'stamp', 0.6); ev.c3_week = H('c3_4', 'week', 'ding', 0.5);
    ev.c3_s4 = S('c3_5');
    ev.c3_today = H('c3_5', 'best', 'whoosh', 0.4); ev.c3_100 = H('c3_5', 'hundred', 'pop', 0.5); ev.c3_1000 = H('c3_5', 'thousand', 'pop', 0.5); ev.c3_notyet = H('c3_5', 'doesnt', 'drop', 0.45);
    ev.c3_notice = H('c3_5', 'notice', 'tick', 0.45); ev.c3_moving = H('c3_5', 'moving', 'swell', 0.4);
    ev.c3_s5 = S('c3_6');
    ev.c3_noone = H('c3_6', 'publicly', 'ding', 0.5); ev.c3_rush = H('c3_6', 'rush', 'boing', 0.45);

    // ===== c4 steal now, read later =====
    ev.c4_s1 = ev.c4_cardOut - 0.1;
    ev.c4_fly = H('c4_2', 'encrypted', 'whoosh', 0.45); ev.c4_tap = H('c4_2', 'taps', 'clank', 0.5); ev.c4_copy = H('c4_2', 'copy', 'blip', 0.5); ev.c4_noise = H('c4_2', 'noise', 'hiss', 0.4);
    ev.c4_s2 = S('c4_3');
    ev.c4_agencies = H('c4_3', 'security', 'pop', 0.5); ev.c4_coll = H('c4_3', 'collecting', 'rain', 0.45); ev.c4_later = H('c4_3', 'later', 'tick', 0.45); ev.c4_arrives = H('c4_3', 'arrives', 'shimmer', 0.5);
    ev.c4_harvest = H('c4_3', 'harvest', 'stamp', 0.6); ev.c4_decrypt = H('c4_3', 'decrypt', 'stamp', 0.55);
    ev.c4_s3 = S('c4_4');
    ev.c4_dead = H('c4_4', 'deadline', 'tick', 0.45); ev.c4_on = H('c4_4', 'switched', 'click', 0.5); ev.c4_med = H('c4_4', 'medical', 'pop', 0.5, -0.3); ev.c4_state = H('c4_4', 'state', 'pop', 0.5, 0); ev.c4_biz = H('c4_4', 'business', 'pop', 0.5, 0.3);
    ev.c4_decades = H('c4_4', 'decades', 'whoosh', 0.45); ev.c4_stolen = H('c4_4', 'stolen', 'drop', 0.45); ev.c4_risk = H('c4_4', 'risk', 'alarm', 0.4);
    ev.c4_s4 = S('c4_5');
    ev.c4_clock = H('c4_5', 'clock', 'tick', 0.45); ev.c4_nist = H('c4_5', 'nist', 'pop', 0.5); ev.c4_2030 = H('c4_5', 'thirty', 'flip', 0.5); ev.c4_2035 = H('c4_5', 'thirtyfive', 'flip', 0.5);
    ev.c4_eu = H('c4_5', 'european', 'pop', 0.5); ev.c4_eu30 = Q('c4_5', 'thirty', 2); ev.c4_google = H('c4_5', 'google', 'pop', 0.5); ev.c4_2029 = H('c4_5', 'twentynine', 'stamp', 0.55);
    ev.c4_s5 = S('c4_6');
    ev.c4_money = H('c4_6', 'money', 'coin', 0.55); ev.c4_wait = H('c4_6', 'wait', 'tick', 0.4);

    // ===== c5 why bitcoin panicked =====
    ev.c5_s1 = ev.c5_cardOut - 0.1;
    ev.c5_math = H('c5_2', 'math', 'ding', 0.5); ev.c5_sig = H('c5_2', 'signature', 'pen', 0.5); ev.c5_curve = H('c5_2', 'elliptic', 'swell', 0.4); ev.c5_shor = H('c5_2', 'shors', 'shimmer', 0.5); ev.c5_too = H('c5_2', 'too', 'crack', 0.55);
    ev.c5_s2 = S('c5_3');
    ev.c5_priv = H('c5_3', 'private', 'click', 0.5); ev.c5_pub = H('c5_3', 'public', 'pop', 0.5); ev.c5_ledger = H('c5_3', 'ledger', 'flip', 0.45); ev.c5_read = H('c5_3', 'read', 'tick', 0.4);
    ev.c5_qc = H('c5_3', 'quantum', 'shimmer', 0.5); ev.c5_back = H('c5_3', 'backwards', 'rewind', 0.45); ev.c5_key = H('c5_3', 'private', 'alarm', 0.45, 0, 1);
    ev.c5_s3 = S('c5_4');
    ev.c5_del = H('c5_4', 'deloitte', 'pop', 0.5); ev.c5_quarter = H('c5_4', 'quarter', 'rain', 0.45); ev.c5_4m = H('c5_4', 'four', 'tick', 0.5); ev.c5_vis = H('c5_4', 'visible', 'alarm', 0.4);
    ev.c5_s4 = S('c5_5');
    ev.c5_switch = H('c5_5', 'switch', 'whoosh', 0.45); ev.c5_agree = H('c5_5', 'agree', 'pop', 0.5); ev.c5_move = H('c5_5', 'move', 'type', 0.4); ev.c5_years = H('c5_5', 'years', 'tick', 0.45);
    ev.c5_warn = H('c5_5', 'warning', 'alarm', 0.4); ev.c5_sell = H('c5_5', 'sellers', 'drop', 0.5); ev.c5_weeks = H('c5_5', 'weeks', 'flip', 0.45);
    ev.c5_s5 = S('c5_6');
    ev.c5_good = H('c5_6', 'good', 'chime', 0.5); ev.c5_exist = H('c5_6', 'exist', 'stamp', 0.55);

    // ===== c6 the new locks =====
    ev.c6_s1 = ev.c6_cardOut - 0.1;
    ev.c6_aes = H('c6_2', 'aes', 'pop', 0.55); ev.c6_notice = H('c6_2', 'notices', 'ding', 0.45); ev.c6_decades = H('c6_2', 'decades', 'ding', 0.45);
    ev.c6_weak = H('c6_2', 'weak', 'alarm', 0.4); ev.c6_hand = H('c6_2', 'handshake', 'clank', 0.5); ev.c6_agree = H('c6_2', 'agree', 'click', 0.5);
    ev.c6_s2 = S('c6_3');
    ev.c6_aug = H('c6_3', 'august', 'flip', 0.45); ev.c6_three = H('c6_3', 'three', 'pop', 0.55); ev.c6_primes = H('c6_3', 'primes', 'whoosh', 0.4); ev.c6_maze = H('c6_3', 'maze', 'shimmer', 0.5);
    ev.c6_dims = H('c6_3', 'dimensions', 'whoosh', 0.4); ev.c6_hash = H('c6_3', 'hashes', 'type', 0.45); ev.c6_short = H('c6_3', 'shortcut', 'clunk', 0.5);
    ev.c6_s3 = S('c6_4');
    ev.c6_started = H('c6_4', 'started', 'whoosh', 0.4); ev.c6_dec = H('c6_4', 'december', 'flip', 0.45); ev.c6_half = H('c6_4', 'half', 'stamp', 0.6); ev.c6_cf = H('c6_4', 'cloudflare', 'pop', 0.45); ev.c6_using = H('c6_4', 'using', 'chime', 0.45);
    ev.c6_s4 = S('c6_5');
    ev.c6_plumb = H('c6_5', 'plumbing', 'clank', 0.5); ev.c6_bill = H('c6_5', 'billions', 'rain', 0.45); ev.c6_cards = H('c6_5', 'cards', 'pop', 0.45); ev.c6_old = H('c6_5', 'old', 'pop', 0.45);
    ev.c6_up = H('c6_5', 'upgraded', 'switch', 0.5); ev.c6_arr = H('c6_5', 'arrives', 'shimmer', 0.45);

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 + 0.05, 'wipe', 0.45); ev.c7_break = H('c7_1', 'break', 'thud', 0.5);
    ev.c7_s2 = S('c7_2');
    ev.c7_not = H('c7_2', 'not', 'stamp', 0.6); ev.c7_puzzle = H('c7_2', 'puzzle', 'tick', 0.45); ev.c7_split = H('c7_2', 'splitting', 'crack', 0.45); ev.c7_primes = H('c7_2', 'primes', 'pop', 0.5);
    ev.c7_s3 = S('c7_3');
    ev.c7_every = H('c7_3', 'every', 'rain', 0.4); ev.c7_cancel = H('c7_3', 'cancel', 'vanish', 0.45); ev.c7_rhythm = H('c7_3', 'rhythm', 'swell', 0.4); ev.c7_mill = H('c7_3', 'million', 'stamp', 0.55); ev.c7_thou = H('c7_3', 'thousand', 'pop', 0.5);
    ev.c7_s4 = S('c7_4');
    ev.c7_shake = H('c7_4', 'shake', 'drop', 0.45); ev.c7_future = H('c7_4', 'future', 'swell', 0.4); ev.c7_stolen = H('c7_4', 'stolen', 'blip', 0.45); ev.c7_tomorrow = H('c7_4', 'tomorrow', 'tick', 0.45);
    ev.c7_race = H('c7_4', 'race', 'whoosh', 0.45); ev.c7_change = H('c7_4', 'change', 'switch', 0.5); ev.c7_every2 = H('c7_4', 'every', 'rain', 0.45); ev.c7_built = H('c7_4', 'built', 'stamp', 0.55);
    ev.c7_s5 = S('c7_5', 0.4);
    ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    ev.c7_like = H('c7_5', 'like', 'pop', 0.6, -0.2); ev.c7_sub = H('c7_5', 'subscribe', 'ding', 0.6, 0.2); ev.c7_ig = H('c7_5', 'instagram', 'pop', 0.55, -0.3); ev.c7_tt = H('c7_5', 'tiktok', 'pop', 0.55, 0.3);
    ev.c7_send = hit(L('c7_5').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
