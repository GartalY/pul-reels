// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.25) => L(id).t - d;
    const H = (id, w, kind, g = 0.55, pan = 0, n = 0) => hit(Wt(id, w, n), kind, g, pan);
    const Q = (id, w, n = 0) => Wt(id, w, n);
    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.15, 'shimmer', 0.35);
    ev.c0_pa = H('c0_1', 'pennsylvania', 'pop', 0.45); ev.c0_nw = H('c0_1', 'naomi', 'chime', 0.5); ev.c0_oldest = H('c0_1', 'oldest', 'stamp', 0.55);
    ev.c0_116 = H('c0_1', 'sixteen', 'ding', 0.55); ev.c0_count0 = Q('c0_1', 'she');
    ev.c0_s2 = S('c0_2');
    ev.c0_1910 = H('c0_2', 'nineteen', 'flip', 0.5); ev.c0_titanic = H('c0_2', 'titanic', 'horn', 0.35); ev.c0_launched = H('c0_2', 'launched', 'stamp', 0.5); ev.c0_modern = H('c0_2', 'modern', 'whoosh', 0.45);
    ev.c0_s3 = S('c0_3');
    ev.c0_six = H('c0_3', 'six', 'tick', 0.5); ev.c0_record = H('c0_3', 'record', 'pop', 0.45); ev.c0_1997 = H('c0_3', 'ninetyseven', 'flip', 0.5);
    ev.c0_jc = H('c0_3', 'jeanne', 'chime', 0.5); ev.c0_122 = H('c0_3', 'twentytwo', 'stamp', 0.6); ev.c0_vg = H('c0_3', 'vincent', 'brush', 0.5);
    ev.c0_s4 = S('c0_4');
    ev.c0_thirty = H('c0_4', 'thirty', 'flip', 0.45); ev.c0_nobody = H('c0_4', 'nobody', 'thud', 0.5); ev.c0_medicine = H('c0_4', 'medicine', 'pop', 0.45, -0.3); ev.c0_billions = H('c0_4', 'billions', 'pop', 0.45, 0.3);
    ev.c0_wall = H('c0_4', 'wall', 'clank', 0.5); ev.c0_recq = H('c0_4', 'record', 'pop', 0.5); ev.c0_fall = H('c0_4', 'fall', 'drop', 0.5);
    ev.c0_s5 = S('c0_5');
    ev.c0_p1 = H('c0_5', 'schedule', 'pop', 0.6, -0.3); ev.c0_p2 = H('c0_5', 'strange', 'coin', 0.55, 0); ev.c0_p3 = H('c0_5', 'someone', 'pop', 0.6, 0.3); ev.c0_beat = H('c0_5', 'beat', 'ding', 0.45);
    ev.c0_s6 = S('c0_6', 0.35); ev.c0_q = H('c0_6', 'limit', 'thud', 0.5);
    ev.title0 = L('c0_6').end + 0.35;
    ev.titleWords = ['IS THERE A LIMIT', 'TO HOW LONG', 'A HUMAN', 'CAN LIVE?'].map((w, i) => ({ w, t: hit(ev.title0 + 0.35 + i * 0.42, 'slam', i === 3 ? 1.0 : 0.6, -0.3 + i * 0.2) }));
    ev.sync_title = ev.titleWords[3].t;
    ev.titleSub = hit(ev.titleWords[3].t + 0.7, 'fwip', 0.4);
    ev.titleBrand = hit(ev.titleWords[3].t + 1.6, 'chime', 0.6);
    ev.titleTock = hit(ev.titleBrand + 0.6, 'tick', 0.45);

    // chapter cards: wipe + number, hook line, card out
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 + 0.05, 'wipe', 0.5); ev[c + '_stamp'] = hit(CH[c].t0 + 0.3, 'slam', 0.75);
      const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45);
      ev[c + '_cardOut'] = h.end + 0.5; hit(ev[c + '_cardOut'] - 0.35, 'wipe', 0.35);
    }
    ev.c1_h = H('c1_1h', 'werent', 'stamp', 0.5);
    ev.c2_h = H('c2_1h', 'doubles', 'ding', 0.45);
    ev.c3_h = H('c3_1h', 'wrong', 'stamp', 0.5);
    ev.c4_h = H('c4_1h', 'stop', 'stamp', 0.45);
    ev.c5_h = H('c5_1h', 'newton', 'ding', 0.5);
    ev.c6_h = H('c6_1h', 'opposite', 'stamp', 0.45);

    // ===== c1 the thirty-year-old elders =====
    ev.c1_s1 = ev.c1_cardOut - 0.1;
    ev.c1_1900 = H('c1_2', 'nineteen', 'flip', 0.5); ev.c1_32 = H('c1_2', 'thirtytwo', 'stamp', 0.55); ev.c1_avg = H('c1_2', 'average', 'tick', 0.4);
    ev.c1_today = H('c1_2', 'today', 'flip', 0.5); ev.c1_70 = H('c1_2', 'seventy', 'stamp', 0.55);
    ev.c1_s2 = S('c1_3');
    ev.c1_fool = H('c1_3', 'fool', 'boing', 0.4); ev.c1_kids = H('c1_3', 'children', 'pop', 0.45); ev.c1_five = H('c1_3', 'five', 'tick', 0.5); ev.c1_drag = H('c1_3', 'dragged', 'drop', 0.5);
    ev.c1_s3 = S('c1_4');
    ev.c1_two = H('c1_4', 'two', 'pop', 0.5); ev.c1_dies = H('c1_4', 'dies', 'drop', 0.4); ev.c1_64 = H('c1_4', 'sixtyfour', 'ding', 0.5); ev.c1_avg2 = H('c1_4', 'average', 'tick', 0.45);
    ev.c1_eq = H('c1_4', 'thirtytwo', 'stamp', 0.55); ev.c1_nobody = H('c1_4', 'nobody', 'thud', 0.5);
    ev.c1_s4 = S('c1_5');
    ev.c1_double = H('c1_5', 'double', 'rise', 0.45); ev.c1_child = H('c1_5', 'childhood', 'pop', 0.45, -0.2); ev.c1_old = H('c1_5', 'old', 'pop', 0.45, 0.2);
    ev.c1_skip = H('c1_5', 'skip', 'scratch', 0.45); ev.c1_wear = H('c1_5', 'wear', 'thud', 0.45);

    // ===== c2 the doubling rule =====
    ev.c2_s1 = ev.c2_cardOut - 0.1;
    ev.c2_us = H('c2_2', 'united', 'pop', 0.4); ev.c2_25 = H('c2_2', 'twentyfive', 'note0', 0.5); ev.c2_3000 = H('c2_2', 'three', 'stamp', 0.5);
    ev.c2_33 = H('c2_2', 'thirtythree', 'note2', 0.5); ev.c2_1500 = H('c2_2', 'fifteen', 'stamp', 0.5); ev.c2_42 = H('c2_2', 'fortytwo', 'note4', 0.5); ev.c2_750 = H('c2_2', 'seven', 'stamp', 0.55);
    ev.c2_s2 = S('c2_3');
    ev.c2_dbl = H('c2_3', 'double', 'rise', 0.45); ev.c2_again = H('c2_3', 'again', 'rise', 0.45); ev.c2_80 = H('c2_3', 'eighties', 'tick', 0.45); ev.c2_steep = H('c2_3', 'steep', 'stretch', 0.45);
    ev.c2_100 = H('c2_3', 'hundred', 'ding', 0.5); ev.c2_bday = H('c2_3', 'birthday', 'pop', 0.4); ev.c2_coin = H('c2_3', 'coin', 'coin', 0.6);
    ev.c2_s3 = S('c2_4');
    ev.c2_1825 = H('c2_4', 'eighteen', 'flip', 0.5); ev.c2_brit = H('c2_4', 'british', 'pen', 0.45); ev.c2_gompertz = H('c2_4', 'gompertz', 'chime', 0.5); ev.c2_law = H('c2_4', 'law', 'stamp', 0.55);
    ev.c2_s4 = S('c2_5');
    ev.c2_one = H('c2_5', 'disease', 'tick', 0.45); ev.c2_heart = H('c2_5', 'heart', 'heart', 0.6, -0.3); ev.c2_lungs = H('c2_5', 'lungs', 'pop', 0.45, -0.1); ev.c2_bones = H('c2_5', 'bones', 'knock', 0.5, 0.1); ev.c2_imm = H('c2_5', 'immune', 'pop', 0.45, 0.3);
    ev.c2_margin = H('c2_5', 'margin', 'shrink', 0.45); ev.c2_shape = H('c2_5', 'shape', 'pen', 0.45); ev.c2_long = H('c2_5', 'long', 'pop', 0.4, -0.3); ev.c2_short = H('c2_5', 'short', 'pop', 0.4, 0.3);
    ev.c2_s5 = S('c2_6');
    ev.c2_wearing = H('c2_6', 'wearing', 'tick', 0.45); ev.c2_cells = H('c2_6', 'cells', 'zoom', 0.5);

    // ===== c3 the countdown in your cells =====
    ev.c3_s1 = ev.c3_cardOut - 0.1;
    ev.c3_60s = H('c3_2', 'sixties', 'flip', 0.45); ev.c3_hay = H('c3_2', 'hayflick', 'chime', 0.5); ev.c3_dish = H('c3_2', 'glass', 'glass', 0.5);
    ev.c3_div1 = H('c3_2', 'divided', 'bubble', 0.45, -0.2, 0); ev.c3_div2 = H('c3_2', 'divided', 'bubble', 0.45, 0.2, 1); ev.c3_stop = H('c3_2', 'stopped', 'thud', 0.55);
    ev.c3_s2 = S('c3_3');
    ev.c3_fetus = H('c3_3', 'fetus', 'pop', 0.45); ev.c3_40 = H('c3_3', 'forty', 'tick', 0.5); ev.c3_60 = H('c3_3', 'sixty', 'tick', 0.5); ev.c3_nomore = H('c3_3', 'more', 'thud', 0.5); ev.c3_limit = H('c3_3', 'limit', 'stamp', 0.6);
    ev.c3_s3 = S('c3_4');
    ev.c3_tips = H('c3_4', 'tips', 'tick', 0.45, 0, 0); ev.c3_telo = H('c3_4', 'telomeres', 'chime', 0.5); ev.c3_lace = H('c3_4', 'shoelace', 'pop', 0.45); ev.c3_shorter = H('c3_4', 'shorter', 'shrink', 0.5); ev.c3_every = H('c3_4', 'division', 'tick', 0.45);
    ev.c3_s4 = S('c3_5');
    ev.c3_2009 = H('c3_5', 'two', 'flip', 0.45); ev.c3_nobel = H('c3_5', 'nobel', 'shimmer', 0.55); ev.c3_enz = H('c3_5', 'telomerase', 'pop', 0.45); ev.c3_cancer = H('c3_5', 'cancer', 'alarm', 0.3);
    ev.c3_rebuild = H('c3_5', 'rebuilding', 'rise', 0.45); ev.c3_never = H('c3_5', 'never', 'bubble', 0.45);
    ev.c3_s5 = S('c3_6');
    ev.c3_clock = H('c3_6', 'clock', 'tick', 0.5); ev.c3_many = H('c3_6', 'many', 'tick', 0.45, 0, 0); ev.c3_damage = H('c3_6', 'damage', 'crack', 0.45); ev.c3_places = H('c3_6', 'places', 'pop', 0.4); ev.c3_switch = H('c3_6', 'switch', 'click', 0.6);
    ev.c3_s6 = S('c3_7');
    ev.c3_faster = H('c3_7', 'faster', 'rise', 0.45, 0, 1); ev.c3_expected = H('c3_7', 'expected', 'tick', 0.45); ev.c3_counted = H('c3_7', 'counted', 'stamp', 0.55);

    // ===== c4 the coin flip =====
    ev.c4_s1 = ev.c4_cardOut - 0.1;
    ev.c4_2018 = H('c4_2', 'twenty', 'flip', 0.45); ev.c4_4000 = H('c4_2', 'four', 'stamp', 0.55); ev.c4_italians = H('c4_2', 'italians', 'pop', 0.45); ev.c4_105 = H('c4_2', 'five', 'ding', 0.45);
    ev.c4_records = H('c4_2', 'records', 'pen', 0.45); ev.c4_2009 = H('c4_2', 'nine', 'flip', 0.4); ev.c4_2015 = H('c4_2', 'fifteen', 'flip', 0.4);
    ev.c4_s2 = S('c4_3');
    ev.c4_dbl = H('c4_3', 'doubling', 'rise', 0.4); ev.c4_soar = H('c4_3', 'soaring', 'stretch', 0.45); ev.c4_didnt = H('c4_3', 'didnt', 'scratch', 0.5); ev.c4_level = H('c4_3', 'levelled', 'clank', 0.5);
    ev.c4_5050 = H('c4_3', 'fiftyfifty', 'coin', 0.6); ev.c4_stayed = H('c4_3', 'stayed', 'tick', 0.45);
    ev.c4_s3 = S('c4_4');
    ev.c4_plateau = H('c4_4', 'plateau', 'stamp', 0.55); ev.c4_wild = H('c4_4', 'wild', 'boing', 0.4); ev.c4_wall = H('c4_4', 'wall', 'crack', 0.5); ev.c4_flip = H('c4_4', 'coin', 'coin', 0.6);
    ev.c4_s4 = S('c4_5');
    ev.c4_add = H('c4_5', 'add', 'pop', 0.45); ev.c4_from = H('c4_5', 'five', 'tick', 0.45); ev.c4_to = H('c4_5', 'twentytwo', 'tick', 0.45); ev.c4_17 = H('c4_5', 'seventeen', 'stamp', 0.55);
    ev.c4_row = H('c4_5', 'row', 'coin', 0.5); ev.c4_odds = H('c4_5', 'thirty', 'stamp', 0.6);
    ev.c4_s5 = S('c4_6');
    ev.c4_hard = H('c4_6', 'hard', 'tick', 0.45); ev.c4_nowall = H('c4_6', 'wall', 'clank', 0.45); ev.c4_few = H('c4_6', 'few', 'drop', 0.45); ev.c4_doubted = H('c4_6', 'doubted', 'scratch', 0.45);
    ev.c4_2019 = H('c4_6', 'nineteen', 'flip', 0.45); ev.c4_archive = H('c4_6', 'archives', 'flutter', 0.5); ev.c4_conf = H('c4_6', 'confirmed', 'stamp', 0.6);
    ev.c4_s6 = S('c4_7');
    ev.c4_sci = H('c4_7', 'scientist', 'tick', 0.4); ev.c4_animals = H('c4_7', 'animals', 'splash', 0.45); ev.c4_strange = H('c4_7', 'stranger', 'boing', 0.4);

    // ===== c5 nature's record holders =====
    ev.c5_s1 = ev.c5_cardOut - 0.1;
    ev.c5_gs = H('c5_2', 'greenland', 'bubble', 0.45); ev.c5_slow = H('c5_2', 'slowly', 'flow', 0.4); ev.c5_eye = H('c5_2', 'eye', 'shimmer', 0.5);
    ev.c5_390 = H('c5_2', 'three', 'stamp', 0.55); ev.c5_give = H('c5_2', 'give', 'tick', 0.45);
    ev.c5_s2 = S('c5_3');
    ev.c5_fem = H('c5_3', 'females', 'pop', 0.45); ev.c5_150 = H('c5_3', 'fifty', 'stamp', 0.55); ev.c5_bow = H('c5_3', 'bowhead', 'splash', 0.5); ev.c5_200 = H('c5_3', 'two', 'tick', 0.45, 0, 0); ev.c5_211 = H('c5_3', 'eleven', 'stamp', 0.55);
    ev.c5_s3 = S('c5_4');
    ev.c5_clam = H('c5_4', 'clam', 'knock', 0.5); ev.c5_ice = H('c5_4', 'iceland', 'ice', 0.5); ev.c5_ming = H('c5_4', 'ming', 'chime', 0.5); ev.c5_507 = H('c5_4', 'five', 'stamp', 0.6); ev.c5_bands = H('c5_4', 'bands', 'pen', 0.45);
    ev.c5_s4 = S('c5_5');
    ev.c5_mole = H('c5_5', 'naked', 'squish', 0.45); ev.c5_mouse = H('c5_5', 'mouse', 'pop', 0.45); ev.c5_30 = H('c5_5', 'thirty', 'stamp', 0.5); ev.c5_3000 = H('c5_5', 'three', 'tick', 0.45);
    ev.c5_flat = H('c5_5', 'didnt', 'scratch', 0.45); ev.c5_all = H('c5_5', 'all', 'ding', 0.45);
    ev.c5_s5 = S('c5_6');
    ev.c5_bio = H('c5_6', 'biology', 'rise', 0.45); ev.c5_human = H('c5_6', 'human', 'pop', 0.5); ev.c5_pushed = H('c5_6', 'pushed', 'stretch', 0.45);

    // ===== c6 wall or door? =====
    ev.c6_s1 = ev.c6_cardOut - 0.1;
    ev.c6_2016 = H('c6_2', 'sixteen', 'flip', 0.45); ev.c6_ny = H('c6_2', 'york', 'pop', 0.45); ev.c6_stop = H('c6_2', 'stopped', 'clank', 0.5); ev.c6_1995 = H('c6_2', 'ninetyfive', 'flip', 0.45);
    ev.c6_125 = H('c6_2', 'twentyfive', 'ding', 0.45); ev.c6_10k = H('c6_2', 'ten', 'stamp', 0.55);
    ev.c6_s2 = S('c6_3');
    ev.c6_push = H('c6_3', 'pushed', 'whoosh', 0.45); ev.c6_2021 = H('c6_3', 'twentyone', 'flip', 0.45, 0, 0); ev.c6_uw = H('c6_3', 'washington', 'pop', 0.45); ev.c6_13 = H('c6_3', 'thirteen', 'tick', 0.5); ev.c6_2100 = H('c6_3', 'twentyone', 'stamp', 0.5, 0, 1);
    ev.c6_s3 = S('c6_4');
    ev.c6_certain = H('c6_4', 'nearly', 'note0', 0.5); ev.c6_122 = H('c6_4', 'twentytwo', 'note1', 0.5); ev.c6_127 = H('c6_4', 'twentyseven', 'note2', 0.5); ev.c6_68 = H('c6_4', 'sixtyeight', 'stamp', 0.5);
    ev.c6_130 = H('c6_4', 'thirty', 'note3', 0.5); ev.c6_13p = H('c6_4', 'thirteen', 'stamp', 0.5); ev.c6_135 = H('c6_4', 'thirtyfive', 'note4', 0.5); ev.c6_unlikely = H('c6_4', 'extremely', 'drop', 0.45);
    ev.c6_s4 = S('c6_5');
    ev.c6_slow = H('c6_5', 'slowing', 'shrink', 0.45); ev.c6_2024 = H('c6_5', 'twenty', 'flip', 0.45, 0, 0); ev.c6_born = H('c6_5', 'born', 'pop', 0.4); ev.c6_hk13 = H('c6_5', 'thirteen', 'stamp', 0.55);
    ev.c6_hk = H('c6_5', 'hong', 'pop', 0.45, -0.3); ev.c6_us3 = H('c6_5', 'three', 'stamp', 0.55); ev.c6_us = H('c6_5', 'united', 'pop', 0.45, 0.3); ev.c6_100 = H('c6_5', 'hundred', 'ding', 0.45);
    ev.c6_s5 = S('c6_6');
    ev.c6_jo = H('c6_6', 'olshansky', 'chime', 0.5); ev.c6_quote = H('c6_6', 'our', 'fwip', 0.45); ev.c6_warranty = H('c6_6', 'warranty', 'stamp', 0.6);

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 + 0.05, 'wipe', 0.45); ev.c7_q = H('c7_1', 'limit', 'thud', 0.5);
    ev.c7_s2 = S('c7_2');
    ev.c7_know = H('c7_2', 'know', 'tick', 0.4); ev.c7_doubles = H('c7_2', 'doubles', 'rise', 0.45); ev.c7_8 = H('c7_2', 'eight', 'stamp', 0.55); ev.c7_damage = H('c7_2', 'damage', 'crack', 0.45);
    ev.c7_s3 = S('c7_3');
    ev.c7_top = H('c7_3', 'top', 'rise', 0.4); ev.c7_level = H('c7_3', 'level', 'clank', 0.45); ev.c7_coin = H('c7_3', 'coin', 'coin', 0.55); ev.c7_nowall = H('c7_3', 'wall', 'crack', 0.5);
    ev.c7_stairs = H('c7_3', 'staircase', 'tick', 0.45); ev.c7_few = H('c7_3', 'few', 'pop', 0.4);
    ev.c7_s4 = S('c7_4');
    ev.c7_more = H('c7_4', 'more', 'pop', 0.45, 0, 0); ev.c7_try = H('c7_4', 'try', 'pop', 0.45); ev.c7_fall = H('c7_4', 'fall', 'stamp', 0.55); ev.c7_alive = H('c7_4', 'alive', 'chime', 0.5);
    ev.c7_150 = H('c7_4', 'fifty', 'tick', 0.45); ev.c7_break = H('c7_4', 'breakthrough', 'zap', 0.4); ev.c7_dont = H('c7_4', 'count', 'scratch', 0.5);
    ev.c7_s5 = S('c7_5');
    ev.c7_miracle = H('c7_5', 'miracle', 'shimmer', 0.55); ev.c7_century = H('c7_5', 'century', 'flip', 0.45); ev.c7_doubled = H('c7_5', 'doubled', 'stamp', 0.55); ev.c7_nw = H('c7_5', 'naomi', 'chime', 0.55);
    ev.c7_s6 = S('c7_6', 0.4);
    ev.sync_logo = ev.c7_s6 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    ev.c7_like = H('c7_6', 'like', 'pop', 0.6, -0.2); ev.c7_sub = H('c7_6', 'subscribe', 'ding', 0.6, 0.2); ev.c7_ig = H('c7_6', 'instagram', 'pop', 0.55, -0.3); ev.c7_tt = H('c7_6', 'tiktok', 'pop', 0.55, 0.3);
    ev.c7_send = hit(L('c7_6').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
