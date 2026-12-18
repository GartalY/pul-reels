// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.25) => L(id).t - d;
    const H = (id, w, kind, g = 0.55, pan = 0, n = 0) => hit(Wt(id, w, n), kind, g, pan);
    const Q = (id, w, n = 0) => Wt(id, w, n);
    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.15, 'shimmer', 0.3);
    ev.c0_one = H('c0_1', 'one', 'tick', 0.5); ev.c0_m1 = H('c0_1', 'more', 'pop', 0.5, -0.2, 0); ev.c0_m2 = H('c0_1', 'more', 'pop', 0.5, 0, 1); ev.c0_m3 = H('c0_1', 'more', 'pop', 0.5, 0.2, 2);
    ev.c0_two = H('c0_1', 'two', 'alarm', 0.35);
    ev.c0_s2 = S('c0_2');
    ev.c0_strange = H('c0_2', 'strange', 'boing', 0.4); ev.c0_half = H('c0_2', 'half', 'stamp', 0.5); ev.c0_fun = H('c0_2', 'fun', 'scratch', 0.45); ev.c0_stop = H('c0_2', 'stop', 'thud', 0.5);
    ev.c0_s3 = S('c0_3');
    ev.c0_hist = H('c0_3', 'history', 'chime', 0.5); ev.c0_dec = H('c0_3', 'december', 'flip', 0.5); ev.c0_eu = H('c0_3', 'european', 'shimmer', 0.45);
    ev.c0_fined = H('c0_3', 'fined', 'stamp', 0.6); ev.c0_cnt0 = Q('c0_3', 'one'); ev.c0_bn = H('c0_3', 'billion', 'coin', 0.55);
    ev.c0_leak = H('c0_3', 'leak', 'scratch', 0.45); ev.c0_design = H('c0_3', 'design', 'slam', 0.6);
    ev.c0_s4 = S('c0_4');
    ev.c0_only = H('c0_4', 'only', 'tick', 0.4); ev.c0_tricks = H('c0_4', 'tricks', 'pop', 0.5); ev.c0_every = H('c0_4', 'every', 'flutter', 0.45); ev.c0_maybe = H('c0_4', 'maybe', 'boing', 0.45); ev.c0_now = H('c0_4', 'now', 'ding', 0.5);
    ev.c0_s5 = S('c0_5');
    ev.c0_p1 = H('c0_5', 'page', 'pop', 0.55, -0.3); ev.c0_p2 = H('c0_5', 'pigeon', 'flap', 0.55, -0.1); ev.c0_p3 = H('c0_5', 'pleasure', 'pop', 0.55, 0.1); ev.c0_p4 = H('c0_5', 'ending', 'pop', 0.55, 0.3);
    ev.c0_s6 = S('c0_6', 0.35); ev.c0_q = H('c0_6', 'stop', 'thud', 0.5);
    ev.title0 = L('c0_6').end + 0.35;
    ev.titleWords = ["WHY CAN'T YOU", 'STOP', 'SCROLLING?'].map((w, i) => ({ w, t: hit(ev.title0 + 0.35 + i * 0.5, 'slam', i === 2 ? 1.0 : 0.65, -0.3 + i * 0.3) }));
    ev.sync_title = ev.titleWords[2].t;
    ev.titleSub = hit(ev.titleWords[2].t + 0.7, 'fwip', 0.4);
    ev.titleBrand = hit(ev.titleWords[2].t + 1.6, 'chime', 0.6);
    ev.titleFish = hit(ev.titleBrand + 0.6, 'bubble', 0.45);

    // chapter cards: wipe + number, hook line, card out
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 + 0.05, 'wipe', 0.5); ev[c + '_stamp'] = hit(CH[c].t0 + 0.3, 'slam', 0.75);
      const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45);
      ev[c + '_cardOut'] = h.end + 0.5; hit(ev[c + '_cardOut'] - 0.35, 'wipe', 0.35);
    }
    ev.c1_h = H('c1_1h', 'without', 'stamp', 0.5);
    ev.c2_h = H('c2_1h', 'same', 'ding', 0.45);
    ev.c3_h = H('c3_1h', 'not', 'stamp', 0.5);
    ev.c4_h = H('c4_1h', 'neither', 'stamp', 0.5);
    ev.c5_h = H('c5_1h', 'shape', 'stamp', 0.45);
    ev.c6_h = H('c6_1h', 'build', 'stamp', 0.5);

    // ===== c1 the page with no bottom =====
    ev.c1_s1 = ev.c1_cardOut - 0.1;
    ev.c1_ending = H('c1_2', 'ending', 'ding', 0.45); ev.c1_chapter = H('c1_2', 'chapter', 'fwip', 0.5); ev.c1_closed = H('c1_2', 'closed', 'thud', 0.5);
    ev.c1_news = H('c1_2', 'newspaper', 'flip', 0.5); ev.c1_ran = H('c1_2', 'ran', 'pop', 0.4); ev.c1_tv = H('c1_2', 'tv', 'switch', 0.4); ev.c1_credits = H('c1_2', 'credits', 'chime', 0.5);
    ev.c1_s2 = S('c1_3');
    ev.c1_cues = H('c1_3', 'stopping', 'stamp', 0.55); ev.c1_tiny = H('c1_3', 'tiny', 'pop', 0.4); ev.c1_more = H('c1_3', 'more', 'blip', 0.5); ev.c1_no = H('c1_3', 'no', 'ding', 0.5);
    ev.c1_s3 = S('c1_4');
    ev.c1_2006 = H('c1_4', 'two', 'flip', 0.5); ev.c1_inf = H('c1_4', 'infinite', 'whoosh', 0.5); ev.c1_bottom = H('c1_4', 'bottom', 'tick', 0.4); ev.c1_appears = H('c1_4', 'appears', 'pop', 0.5);
    ev.c1_ms = H('c1_4', 'microsoft', 'pen', 0.45); ev.c1_patent = H('c1_4', 'patent', 'stamp', 0.5); ev.c1_aza = H('c1_4', 'aza', 'chime', 0.5); ev.c1_cred = H('c1_4', 'credited', 'pop', 0.4);
    ev.c1_s4 = S('c1_5');
    ev.c1_click = H('c1_5', 'click', 'click', 0.6); ev.c1_blind = H('c1_5', 'blind', 'thud', 0.45); ev.c1_guess = H('c1_5', 'guess', 'tick', 0.45);
    ev.c1_half = H('c1_5', 'half', 'stamp', 0.5); ev.c1_lives = Q('c1_5', 'lifetimes'); ev.c1_month = H('c1_5', 'month', 'flip', 0.5);
    ev.c1_s5 = S('c1_6');
    ev.c1_pull = H('c1_6', 'pull', 'stretch', 0.45); ev.c1_lb = H('c1_6', 'loren', 'chime', 0.5); ev.c1_years = H('c1_6', 'years', 'flip', 0.4);
    ev.c1_quote = H('c1_6', 'quote', 'fwip', 0.45); ev.c1_addictive = H('c1_6', 'addictive', 'stamp', 0.6);
    ev.c1_s6 = S('c1_7');
    ev.c1_gone = H('c1_7', 'gone', 'vanish', 0.5); ev.c1_nothing = H('c1_7', 'nothing', 'thud', 0.4); ev.c1_want = H('c1_7', 'want', 'rise', 0.45); ev.c1_pigeon = H('c1_7', 'pigeon', 'flap', 0.6);

    // ===== c2 the pigeon and the maybe =====
    ev.c2_s1 = ev.c2_cardOut - 0.1;
    ev.c2_sk = H('c2_2', 'skinner', 'chime', 0.5, -0.2); ev.c2_fe = H('c2_2', 'ferster', 'chime', 0.5, 0.2); ev.c2_box = H('c2_2', 'box', 'knock', 0.5); ev.c2_key = H('c2_2', 'key', 'tick', 0.45);
    ev.c2_peck = H('c2_2', 'peck', 'knock', 0.5); ev.c2_some = Q('c2_2', 'sometimes'); ev.c2_food = H('c2_2', 'food', 'rain', 0.45);
    ev.c2_s2 = S('c2_3');
    ev.c2_fixed = H('c2_3', 'fixed', 'stamp', 0.5); ev.c2_tenth = H('c2_3', 'tenth', 'ding', 0.5); ev.c2_ate = H('c2_3', 'ate', 'pop', 0.4); ev.c2_break = H('c2_3', 'break', 'winddown', 0.35);
    ev.c2_s3 = S('c2_4');
    ev.c2_unpred = H('c2_4', 'unpredictable', 'boing', 0.45); ev.c2_three = H('c2_4', 'three', 'note0', 0.5); ev.c2_thirty = H('c2_4', 'thirty', 'note3', 0.5);
    ev.c2_fast = H('c2_4', 'fast', 'type', 0.5); ev.c2_kept = H('c2_4', 'kept', 'rise', 0.4); ev.c2_stopped = H('c2_4', 'stopped', 'thud', 0.45);
    ev.c2_s4 = S('c2_5');
    ev.c2_var = H('c2_5', 'variable', 'stamp', 0.55); ev.c2_look = H('c2_5', 'look', 'whoosh', 0.4);
    ev.c2_sw1 = H('c2_5', 'swipe', 'fwip', 0.5, -0.2, 0); ev.c2_b1 = H('c2_5', 'boring', 'tick', 0.4, 0, 0); ev.c2_sw2 = H('c2_5', 'swipe', 'fwip', 0.5, 0, 1); ev.c2_b2 = H('c2_5', 'boring', 'tick', 0.4, 0, 1);
    ev.c2_sw3 = H('c2_5', 'swipe', 'fwip', 0.5, 0.2, 2); ev.c2_funny = H('c2_5', 'funniest', 'shimmer', 0.55); ev.c2_never = H('c2_5', 'never', 'tick', 0.4); ev.c2_might = H('c2_5', 'might', 'ding', 0.5);
    ev.c2_s5 = S('c2_6');
    ev.c2_ec = H('c2_6', 'european', 'pen', 0.4); ev.c2_500 = H('c2_6', 'hundred', 'stamp', 0.55, 0, 0); ev.c2_cnt0 = Q('c2_6', 'more'); ev.c2_maybes = H('c2_6', 'maybes', 'flutter', 0.5);
    ev.c2_power = H('c2_6', 'powerful', 'rise', 0.4); ev.c2_brain = H('c2_6', 'brain', 'zoom', 0.5); ev.c2_myth = H('c2_6', 'myth', 'stamp', 0.5);

    // ===== c3 the wanting chemical =====
    ev.c3_s1 = ev.c3_cardOut - 0.1;
    ev.c3_80 = H('c3_2', 'eighties', 'flip', 0.45); ev.c3_ws = H('c3_2', 'wolfram', 'chime', 0.5); ev.c3_cells = H('c3_2', 'cells', 'blip', 0.45); ev.c3_monkeys = H('c3_2', 'monkeys', 'pop', 0.45);
    ev.c3_juice = H('c3_2', 'juice', 'sip', 0.5); ev.c3_fired = H('c3_2', 'fired', 'zap', 0.5); ev.c3_burst = H('c3_2', 'burst', 'type', 0.55);
    ev.c3_s2 = S('c3_3');
    ev.c3_learned = H('c3_3', 'learned', 'tick', 0.4); ev.c3_light = H('c3_3', 'light', 'switch', 0.5); ev.c3_juice2 = H('c3_3', 'juice', 'sip', 0.45, 0, 0);
    ev.c3_atlight = H('c3_3', 'light', 'zap', 0.5, 0, 1); ev.c3_barely = H('c3_3', 'barely', 'tick', 0.4); ev.c3_promise = H('c3_3', 'promise', 'shimmer', 0.55);
    ev.c3_s3 = S('c3_4');
    ev.c3_light3 = H('c3_4', 'light', 'switch', 0.45); ev.c3_nojuice = H('c3_4', 'no', 'scratch', 0.45); ev.c3_quiet = H('c3_4', 'quiet', 'drop', 0.5); ev.c3_below = H('c3_4', 'below', 'shrink', 0.45);
    ev.c3_notpl = H('c3_4', 'pleasure', 'stamp', 0.5); ev.c3_surprise = H('c3_4', 'surprise', 'boing', 0.5); ev.c3_better = H('c3_4', 'better', 'note4', 0.5); ev.c3_worse = H('c3_4', 'worse', 'note0', 0.5);
    ev.c3_s4 = S('c3_5');
    ev.c3_kb = H('c3_5', 'kent', 'chime', 0.5); ev.c3_mice = H('c3_5', 'mice', 'pop', 0.45, 0, 0); ev.c3_harder = H('c3_5', 'harder', 'type', 0.5); ev.c3_sweet = H('c3_5', 'sweet', 'ding', 0.45);
    ev.c3_enjoy = H('c3_5', 'enjoy', 'tick', 0.4); ev.c3_wanting = H('c3_5', 'wanting', 'rise', 0.5); ev.c3_liking = H('c3_5', 'liking', 'stamp', 0.55);
    ev.c3_s5 = S('c3_6');
    ev.c3_strange = H('c3_6', 'strange', 'boing', 0.4); ev.c3_want = H('c3_6', 'want', 'rise', 0.45); ev.c3_without = H('c3_6', 'without', 'drop', 0.45); ev.c3_runs = H('c3_6', 'surprises', 'pop', 0.45); ev.c3_machine = H('c3_6', 'machine', 'stamp', 0.55);
    ev.c3_s6 = S('c3_7');
    ev.c3_attn = H('c3_7', 'attention', 'crack', 0.45); ev.c3_gold = H('c3_7', 'goldfish', 'bubble', 0.6);

    // ===== c4 in defence of the goldfish =====
    ev.c4_s1 = ev.c4_cardOut - 0.1;
    ev.c4_viral = H('c4_2', 'viral', 'flutter', 0.45); ev.c4_2015 = H('c4_2', 'twenty', 'flip', 0.45); ev.c4_ms = H('c4_2', 'microsoft', 'pen', 0.45); ev.c4_numbers = H('c4_2', 'numbers', 'tick', 0.4);
    ev.c4_sb = H('c4_2', 'statistic', 'pop', 0.5); ev.c4_nobody = H('c4_2', 'nobody', 'thud', 0.45); ev.c4_study = H('c4_2', 'study', 'scratch', 0.5);
    ev.c4_s2 = S('c4_3');
    ev.c4_report = H('c4_3', 'report', 'fwip', 0.45); ev.c4_killing = H('c4_3', 'killing', 'tick', 0.4); ev.c4_again = H('c4_3', 'again', 'stamp', 0.55);
    ev.c4_s3 = S('c4_4');
    ev.c4_gf = H('c4_4', 'goldfish', 'bubble', 0.5, 0, 0); ev.c4_ply = H('c4_4', 'plymouth', 'chime', 0.45); ev.c4_lever = H('c4_4', 'lever', 'knock', 0.5); ev.c4_food = H('c4_4', 'food', 'rain', 0.4);
    ev.c4_hour = H('c4_4', 'hour', 'ding', 0.5); ev.c4_months = H('c4_4', 'months', 'stamp', 0.55);
    ev.c4_s4 = S('c4_5');
    ev.c4_you = H('c4_5', 'you', 'pop', 0.45); ev.c4_books = H('c4_5', 'books', 'flip', 0.45); ev.c4_seasons = H('c4_5', 'seasons', 'switch', 0.4); ev.c4_films = H('c4_5', 'films', 'pop', 0.45);
    ev.c4_broken = H('c4_5', 'broken', 'crack', 0.45); ev.c4_compete = H('c4_5', 'competed', 'whoosh', 0.45); ev.c4_win = H('c4_5', 'win', 'stamp', 0.5);
    ev.c4_s5 = S('c4_6');
    ev.c4_reg = H('c4_6', 'regulators', 'shimmer', 0.5); ev.c4_step = H('c4_6', 'step', 'thud', 0.5);

    // ===== c5 fined for a design =====
    ev.c5_s1 = ev.c5_cardOut - 0.1;
    ev.c5_dsa = H('c5_2', 'digital', 'stamp', 0.5); ev.c5_big = H('c5_2', 'biggest', 'pop', 0.4); ev.c5_check = H('c5_2', 'check', 'tick', 0.5); ev.c5_harm = H('c5_2', 'harm', 'alarm', 0.25); ev.c5_fix = H('c5_2', 'fix', 'ding', 0.5);
    ev.c5_s2 = S('c5_3');
    ev.c5_189 = H('c5_3', 'eightynine', 'stamp', 0.5); ev.c5_cnt0 = Q('c5_3', 'about'); ev.c5_15 = H('c5_3', 'fifteen', 'note2', 0.5); ev.c5_4h = H('c5_3', 'four', 'tick', 0.45);
    ev.c5_29 = H('c5_3', 'twentynine', 'note4', 0.5); ev.c5_teens = H('c5_3', 'teens', 'pop', 0.4); ev.c5_intended = H('c5_3', 'intended', 'tick', 0.4); ev.c5_night = H('c5_3', 'night', 'shimmer', 0.45);
    ev.c5_s3 = S('c5_4');
    ev.c5_fine = H('c5_4', 'fine', 'thud', 0.5); ev.c5_cnt1 = Q('c5_4', 'one'); ev.c5_bn = H('c5_4', 'billion', 'coin', 0.55); ev.c5_biggest = H('c5_4', 'biggest', 'stamp', 0.55);
    ev.c5_double = H('c5_4', 'double', 'rise', 0.45); ev.c5_earlier = H('c5_4', 'earlier', 'pop', 0.4); ev.c5_together = H('c5_4', 'together', 'clank', 0.45);
    ev.c5_s4 = S('c5_5');
    ev.c5_may = H('c5_5', 'may', 'flip', 0.5); ev.c5_plan = H('c5_5', 'plan', 'pen', 0.45); ev.c5_breaks = H('c5_5', 'breaks', 'tick', 0.5); ev.c5_limits = H('c5_5', 'limits', 'tick', 0.5, 0, 0); ev.c5_inf = H('c5_5', 'infinite', 'tick', 0.5);
    ev.c5_s5 = S('c5_6');
    ev.c5_dis = H('c5_6', 'disagrees', 'thud', 0.5); ev.c5_faith = H('c5_6', 'faith', 'pop', 0.4); ev.c5_court = H('c5_6', 'courts', 'knock', 0.55); ev.c5_years = H('c5_6', 'years', 'flutter', 0.45);
    ev.c5_s6 = S('c5_7');
    ev.c5_wait = H('c5_7', 'wait', 'tick', 0.4); ev.c5_end = H('c5_7', 'ending', 'chime', 0.55);

    // ===== c6 putting the ending back =====
    ev.c6_s1 = ev.c6_cardOut - 0.1;
    ev.c6_2018 = H('c6_2', 'twenty', 'flip', 0.45, 0, 0); ev.c6_mh = H('c6_2', 'melissa', 'chime', 0.5); ev.c6_143 = H('c6_2', 'fortythree', 'stamp', 0.5); ev.c6_cap = H('c6_2', 'cap', 'clank', 0.45);
    ev.c6_ten = H('c6_2', 'ten', 'ding', 0.5); ev.c6_30 = H('c6_2', 'thirty', 'tick', 0.45); ev.c6_3w = H('c6_2', 'weeks', 'flip', 0.45);
    ev.c6_s2 = S('c6_3');
    ev.c6_usual = H('c6_3', 'usual', 'pop', 0.4); ev.c6_lonely = H('c6_3', 'loneliness', 'shrink', 0.45); ev.c6_dep = H('c6_3', 'depression', 'shrink', 0.45); ev.c6_small = H('c6_3', 'small', 'tick', 0.4); ev.c6_dir = H('c6_3', 'direction', 'ding', 0.5);
    ev.c6_s3 = S('c6_4');
    ev.c6_back = H('c6_4', 'stopping', 'pop', 0.45); ev.c6_timer = H('c6_4', 'timer', 'beep', 0.4); ev.c6_auto = H('c6_4', 'autoplay', 'click', 0.6); ev.c6_five = H('c6_4', 'five', 'note3', 0.5); ev.c6_bed = H('c6_4', 'bedroom', 'knock', 0.5);
    ev.c6_s4 = S('c6_5');
    ev.c6_weak = H('c6_5', 'weak', 'tick', 0.4); ev.c6_free = H('c6_5', 'free', 'shimmer', 0.45); ev.c6_last = H('c6_5', 'last', 'flip', 0.5); ev.c6_credits = H('c6_5', 'credits', 'chime', 0.45); ev.c6_q = H('c6_5', 'want', 'ding', 0.55);

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 + 0.05, 'wipe', 0.45); ev.c7_q = H('c7_1', 'stop', 'thud', 0.5); ev.c7_three = H('c7_1', 'three', 'pop', 0.5); ev.c7_stacked = H('c7_1', 'stacked', 'clank', 0.45);
    ev.c7_s2 = S('c7_2');
    ev.c7_r1 = H('c7_2', 'one', 'note0', 0.55); ev.c7_r1b = H('c7_2', 'nothing', 'tick', 0.4); ev.c7_r2 = H('c7_2', 'two', 'note2', 0.55); ev.c7_r2b = H('c7_2', 'maybe', 'boing', 0.4, 0, 0);
    ev.c7_r3 = H('c7_2', 'three', 'note4', 0.55); ev.c7_r3b = H('c7_2', 'liking', 'stamp', 0.5); ev.c7_fun = H('c7_2', 'fun', 'drop', 0.4);
    ev.c7_s3 = S('c7_3');
    ev.c7_broken = H('c7_3', 'broken', 'scratch', 0.45); ev.c7_will = H('c7_3', 'willpower', 'scratch', 0.45); ev.c7_design = H('c7_3', 'design', 'pop', 0.5); ev.c7_old = H('c7_3', 'old', 'pop', 0.5);
    ev.c7_know = H('c7_3', 'know', 'shimmer', 0.5); ev.c7_hiding = H('c7_3', 'hiding', 'chime', 0.55);
    ev.c7_s5 = S('c7_4', 0.4);
    ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    ev.c7_like = H('c7_4', 'like', 'pop', 0.6, -0.2); ev.c7_sub = H('c7_4', 'subscribe', 'ding', 0.6, 0.2); ev.c7_ig = H('c7_4', 'instagram', 'pop', 0.55, -0.3); ev.c7_tt = H('c7_4', 'tiktok', 'pop', 0.55, 0.3);
    ev.c7_send = hit(L('c7_4').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
