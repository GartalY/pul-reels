// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.25) => L(id).t - d; // a shot that starts just before a line
    const H = (id, w, kind, g = 0.55, pan = 0, n = 0) => hit(Wt(id, w, n), kind, g, pan);
    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.15, 'swell', 0.35);
    ev.c0_1949 = H('c0_1', 'nineteen', 'stamp', 0.6); ev.c0_japan = H('c0_1', 'japan', 'pop', 0.5); ev.c0_27 = H('c0_1', 'two', 'rain', 0.45);
    ev.c0_last = H('c0_1', 'last', 'whoosh', 0.45); ev.c0_671 = H('c0_1', 'six', 'tick', 0.5); ev.c0_fewest = H('c0_1', 'fewest', 'stamp', 0.6); ev.c0_1899 = H('c0_1', 'eighteen', 'ding', 0.45);
    ev.c0_s2 = S('c0_2');
    ev.c0_party = H('c0_2', 'ruling', 'flip', 0.5); ev.c0_plan = H('c0_2', 'plan', 'pen', 0.5); ev.c0_yen = H('c0_2', 'ten', 'coin', 0.6); ev.c0_usd = H('c0_2', 'sixtythree', 'coin', 0.5); ev.c0_third = H('c0_2', 'third', 'pop', 0.55);
    ev.c0_s3 = S('c0_3');
    ev.c0_alone = H('c0_3', 'alone', 'boing', 0.4); ev.c0_kr = H('c0_3', 'korea', 'pop', 0.5, 0.3); ev.c0_cn = H('c0_3', 'china', 'pop', 0.5, 0.1); ev.c0_fr = H('c0_3', 'france', 'pop', 0.5, -0.3); ev.c0_fewer = H('c0_3', 'fewer', 'drop', 0.5);
    ev.c0_s4 = S('c0_4');
    ev.c0_strange = H('c0_4', 'strange', 'scratch', 0.45); ev.c0_more = H('c0_4', 'more', 'rain', 0.45); ev.c0_82 = H('c0_4', 'eight', 'stamp', 0.6); ev.c0_many = H('c0_4', 'many', 'tick', 0.45); ev.c0_short = H('c0_4', 'short', 'boing', 0.5);
    ev.c0_s5 = S('c0_5');
    ev.c0_q1 = H('c0_5', 'magic', 'pop', 0.6, -0.3); ev.c0_q2 = H('c0_5', 'reasons', 'pop', 0.6, 0); ev.c0_q3 = H('c0_5', 'run', 'pop', 0.6, 0.3);
    ev.c0_s6 = S('c0_6', 0.35); ev.c0_why = H('c0_6', 'fewer', 'thud', 0.5);
    ev.title0 = L('c0_6').end + 0.35;
    ev.titleWords = ['FEWER', 'BABIES,', 'MORE', 'PEOPLE?'].map((w, i) => ({ w, t: hit(ev.title0 + 0.35 + i * 0.42, 'slam', i === 3 ? 1.0 : 0.6, -0.3 + i * 0.2) }));
    ev.sync_title = ev.titleWords[3].t;
    ev.titleSub = hit(ev.titleWords[3].t + 0.7, 'fwip', 0.4);
    ev.titleBrand = hit(ev.titleWords[3].t + 1.6, 'chime', 0.6);
    ev.titleStork = hit(ev.titleBrand + 0.6, 'flap', 0.35);

    // chapter cards: wipe + number, hook line, card out
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 + 0.05, 'wipe', 0.5); ev[c + '_stamp'] = hit(CH[c].t0 + 0.3, 'slam', 0.75);
      const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45);
      ev[c + '_cardOut'] = h.end + 0.5; hit(ev[c + '_cardOut'] - 0.35, 'wipe', 0.35);
    }
    ev.c1_h2 = H('c1_1h', 'not', 'scratch', 0.5);
    ev.c2_h = H('c2_1h', 'happy', 'chime', 0.5);
    ev.c3_h = H('c3_1h', 'cant', 'thud', 0.45);
    ev.c4_h = H('c4_1h', 'pay', 'coin', 0.5);
    ev.c5_h = H('c5_1h', 'collapse', 'crash', 0.45);
    ev.c6_h = H('c6_1h', 'outnumber', 'tick', 0.45);

    // ===== c1 the magic number =====
    ev.c1_s1 = ev.c1_cardOut - 0.1;
    ev.c1_rate = H('c1_2', 'fertility', 'pen', 0.5); ev.c1_avg = H('c1_2', 'average', 'tick', 0.45); ev.c1_woman = H('c1_2', 'woman', 'pop', 0.5); ev.c1_life = H('c1_2', 'lifetime', 'swell', 0.35);
    ev.c1_s2 = S('c1_3');
    ev.c1_two = H('c1_3', 'two', 'pop', 0.5); ev.c1_parents = H('c1_3', 'parents', 'pop', 0.5, -0.2); ev.c1_kids = H('c1_3', 'children', 'pop', 0.5, 0.2);
    ev.c1_105 = H('c1_3', 'hundred', 'blip', 0.5); ev.c1_girls = H('c1_3', 'girls', 'blip', 0.5); ev.c1_never = H('c1_3', 'never', 'vanish', 0.45); ev.c1_21 = H('c1_3', 'point', 'stamp', 0.65);
    ev.c1_s3 = S('c1_4');
    ev.c1_world = H('c1_4', 'world', 'whoosh', 0.45); ev.c1_60s = H('c1_4', 'nineteensixties', 'flip', 0.5); ev.c1_five = H('c1_4', 'five', 'ding', 0.5); ev.c1_2024 = H('c1_4', 'twenty', 'flip', 0.5); ev.c1_225 = H('c1_4', 'two', 'ding', 0.5, 0, 0); ev.c1_above = H('c1_4', 'above', 'tick', 0.45);
    ev.c1_s4 = S('c1_5');
    ev.c1_half = H('c1_5', 'half', 'rain', 0.45); ev.c1_below = H('c1_5', 'below', 'drop', 0.5);
    ev.c1_s5 = S('c1_6');
    ev.c1_kr = H('c1_6', 'korea', 'pop', 0.5); ev.c1_072 = H('c1_6', 'zero', 'stamp', 0.6); ev.c1_lowest = H('c1_6', 'lowest', 'drop', 0.45);
    ev.c1_100 = H('c1_6', 'hundred', 'rain', 0.45); ev.c1_36 = H('c1_6', 'thirtysix', 'tick', 0.5); ev.c1_13 = H('c1_6', 'thirteen', 'drop', 0.55);
    ev.c1_s6 = S('c1_7');
    ev.c1_5to2 = H('c1_7', 'five', 'ding', 0.45); ev.c1_to2 = H('c1_7', 'two', 'ding', 0.45); ev.c1_lifetime = H('c1_7', 'single', 'boing', 0.4);

    // ===== c2 the children who lived =====
    ev.c2_s1 = ev.c2_cardOut - 0.1;
    ev.c2_1800 = H('c2_2', 'eighteen', 'flip', 0.5); ev.c2_43 = H('c2_2', 'fortythree', 'stamp', 0.6); ev.c2_half = H('c2_2', 'almost', 'vanish', 0.45); ev.c2_today = H('c2_2', 'today', 'whoosh', 0.45); ev.c2_4 = H('c2_2', 'four', 'chime', 0.6);
    ev.c2_s2 = S('c2_3');
    ev.c2_trust = H('c2_3', 'trust', 'chime', 0.45); ev.c2_six = H('c2_3', 'six', 'pop', 0.5); ev.c2_two = H('c2_3', 'two', 'pop', 0.5); ev.c2_deaths = H('c2_3', 'deaths', 'drop', 0.5); ev.c2_births = H('c2_3', 'births', 'drop', 0.5);
    ev.c2_s3 = S('c2_4');
    ev.c2_cities = H('c2_4', 'cities', 'whoosh', 0.5); ev.c2_1950 = H('c2_4', 'nineteen', 'flip', 0.5); ev.c2_half2 = H('c2_4', 'half', 'ding', 0.5); ev.c2_farm = H('c2_4', 'farm', 'pop', 0.5); ev.c2_hands = H('c2_4', 'hands', 'pop', 0.5);
    ev.c2_flat = H('c2_4', 'city', 'whoosh', 0.45, 0, 1); ev.c2_bed = H('c2_4', 'bedroom', 'tick', 0.5); ev.c2_fees = H('c2_4', 'school', 'coin', 0.5); ev.c2_care = H('c2_4', 'care', 'tick', 0.5);
    ev.c2_s4 = S('c2_5');
    ev.c2_big = H('c2_5', 'biggest', 'swell', 0.35); ev.c2_school = H('c2_5', 'school', 'bell', 0.45); ev.c2_contra = H('c2_5', 'contraception', 'pop', 0.5); ev.c2_study = H('c2_5', 'study', 'pen', 0.45); ev.c2_work = H('c2_5', 'work', 'tick', 0.45); ev.c2_choose = H('c2_5', 'choose', 'ding', 0.5);
    ev.c2_later = H('c2_5', 'later', 'flip', 0.5); ev.c2_fewerk = H('c2_5', 'fewer', 'drop', 0.5);
    ev.c2_s5 = S('c2_6');
    ev.c2_myth = H('c2_6', 'myth', 'stamp', 0.6); ev.c2_dont = H('c2_6', 'dont', 'scratch', 0.5); ev.c2_un = H('c2_6', 'united', 'pop', 0.5); ev.c2_surpr = H('c2_6', 'surprising', 'boing', 0.45);

    // ===== c3 the children people want =====
    ev.c3_s1 = ev.c3_cardOut - 0.1;
    ev.c3_unfpa = H('c3_2', 'un', 'pop', 0.5); ev.c3_14k = H('c3_2', 'fourteen', 'rain', 0.45); ev.c3_14c = H('c3_2', 'fourteen', 'tick', 0.45, 0, 1); ev.c3_1in5 = H('c3_2', 'one', 'stamp', 0.6); ev.c3_fewer = H('c3_2', 'fewer', 'drop', 0.45);
    ev.c3_s2 = S('c3_3');
    ev.c3_health = H('c3_3', 'health', 'scratch', 0.45); ev.c3_money = H('c3_3', 'money', 'coin', 0.6); ev.c3_39 = H('c3_3', 'thirtynine', 'stamp', 0.6); ev.c3_limits = H('c3_3', 'limits', 'tick', 0.45);
    ev.c3_s3 = S('c3_4');
    ev.c3_usa = H('c3_4', 'united', 'pop', 0.5); ev.c3_17 = H('c3_4', 'seventeen', 'tick', 0.45); ev.c3_310 = H('c3_4', 'three', 'coin', 0.6);
    ev.c3_s4 = S('c3_5');
    ev.c3_kr = H('c3_5', 'korea', 'pop', 0.5); ev.c3_8x = H('c3_5', 'eight', 'stamp', 0.6); ev.c3_income = H('c3_5', 'income', 'coin', 0.5); ev.c3_highest = H('c3_5', 'highest', 'ding', 0.5);
    ev.c3_s5 = S('c3_6');
    ev.c3_house = H('c3_6', 'housing', 'pop', 0.5, -0.3); ev.c3_hours = H('c3_6', 'hours', 'tick', 0.5, 0); ev.c3_wed = H('c3_6', 'weddings', 'bell', 0.45, 0.3); ev.c3_32 = H('c3_6', 'thirtytwo', 'stamp', 0.6); ev.c3_oldest = H('c3_6', 'oldest', 'ding', 0.45);
    ev.c3_s6 = S('c3_7');
    ev.c3_start = H('c3_7', 'later', 'flip', 0.45); ev.c3_second = H('c3_7', 'second', 'vanish', 0.45); ev.c3_third = H('c3_7', 'third', 'vanish', 0.45); ev.c3_smaller = H('c3_7', 'smaller', 'shrink', 0.5);

    // ===== c4 can money buy babies? =====
    ev.c4_s1 = ev.c4_cardOut - 0.1;
    ev.c4_kr = H('c4_2', 'korea', 'pop', 0.5); ev.c4_300 = H('c4_2', 'three', 'coin', 0.6); ev.c4_200b = H('c4_2', 'two', 'coin', 0.5); ev.c4_2006 = H('c4_2', 'since', 'flip', 0.45); ev.c4_falling = H('c4_2', 'falling', 'drop', 0.55);
    ev.c4_s2 = S('c4_3');
    ev.c4_hu = H('c4_3', 'hungary', 'pop', 0.5); ev.c4_123 = H('c4_3', 'one', 'tick', 0.5); ev.c4_161 = H('c4_3', 'one', 'ding', 0.55, 0, 1); ev.c4_slid = H('c4_3', 'slid', 'drop', 0.5); ev.c4_131 = H('c4_3', 'one', 'tick', 0.5, 0, 3);
    ev.c4_s3 = S('c4_4');
    ev.c4_nudge = H('c4_4', 'nudge', 'pop', 0.5); ev.c4_exp = H('c4_4', 'expensive', 'coin', 0.5); ev.c4_quebec = H('c4_4', 'quebecs', 'pop', 0.5); ev.c4_15k = H('c4_4', 'fifteen', 'stamp', 0.6);
    ev.c4_s4 = S('c4_5');
    ev.c4_moving = H('c4_5', 'moving', 'whoosh', 0.45); ev.c4_wed = H('c4_5', 'weddings', 'bell', 0.5); ev.c4_08 = H('c4_5', 'zero', 'ding', 0.5); ev.c4_09 = H('c4_5', 'zero', 'chime', 0.6, 0, 1);
    ev.c4_s5 = S('c4_6');
    ev.c4_switch = H('c4_6', 'switch', 'switch', 0.5); ev.c4_scary = H('c4_6', 'scary', 'thud', 0.45); ev.c4_low = H('c4_6', 'low', 'drop', 0.45);

    // ===== c5 will we run out of people? =====
    ev.c5_s1 = ev.c5_cardOut - 0.1;
    ev.c5_isnt = H('c5_2', 'isnt', 'stamp', 0.6); ev.c5_grow = H('c5_2', 'growing', 'rise', 0.45); ev.c5_60 = H('c5_2', 'sixty', 'tick', 0.45); ev.c5_103 = H('c5_2', 'ten', 'stamp', 0.6); ev.c5_2080 = H('c5_2', 'twentyeighties', 'flip', 0.45); ev.c5_decl = H('c5_2', 'decline', 'drop', 0.45);
    ev.c5_s2 = S('c5_3');
    ev.c5_mom = H('c5_3', 'momentum', 'whoosh', 0.5); ev.c5_gen = H('c5_3', 'generation', 'rain', 0.45); ev.c5_smaller = H('c5_3', 'smaller', 'shrink', 0.45); ev.c5_ship = H('c5_3', 'ship', 'horn', 0.4); ev.c5_engine = H('c5_3', 'engine', 'winddown', 0.4);
    ev.c5_s3 = S('c5_4');
    ev.c5_map = H('c5_4', 'map', 'whoosh', 0.45); ev.c5_niger = H('c5_4', 'niger', 'pop', 0.5, -0.3); ev.c5_chad = H('c5_4', 'chad', 'pop', 0.5, 0); ev.c5_som = H('c5_4', 'somalia', 'pop', 0.5, 0.3); ev.c5_six = H('c5_4', 'six', 'ding', 0.5);
    ev.c5_2100 = H('c5_4', 'twentyone', 'flip', 0.45); ev.c5_half = H('c5_4', 'half', 'stamp', 0.6); ev.c5_ssa = H('c5_4', 'subsaharan', 'chime', 0.5);
    ev.c5_s4 = S('c5_5');
    ev.c5_lancet = H('c5_5', 'lancet', 'pop', 0.5); ev.c5_2050 = H('c5_5', 'fifty', 'flip', 0.45); ev.c5_3of4 = H('c5_5', 'three', 'rain', 0.45); ev.c5_97 = H('c5_5', 'ninetyseven', 'stamp', 0.6);
    ev.c5_s5 = S('c5_6');
    ev.c5_fewerp = H('c5_6', 'fewer', 'scratch', 0.45); ev.c5_older = H('c5_6', 'older', 'ding', 0.55);

    // ===== c6 a world of grandparents =====
    ev.c6_s1 = ev.c6_cardOut - 0.1;
    ev.c6_jp = H('c6_2', 'japan', 'pop', 0.5); ev.c6_296 = H('c6_2', 'twentynine', 'stamp', 0.6); ev.c6_65 = H('c6_2', 'sixtyfive', 'rain', 0.45); ev.c6_1in3 = H('c6_2', 'one', 'ding', 0.5);
    ev.c6_s2 = S('c6_3');
    ev.c6_year = H('c6_3', 'year', 'flip', 0.45); ev.c6_900 = H('c6_3', 'nine', 'drop', 0.55); ev.c6_city = H('c6_3', 'city', 'vanish', 0.5); ev.c6_every = H('c6_3', 'every', 'tick', 0.45);
    ev.c6_s3 = S('c6_4');
    ev.c6_workers = H('c6_4', 'workers', 'pop', 0.5, -0.3); ev.c6_pens = H('c6_4', 'pensions', 'coin', 0.5, 0.3); ev.c6_doc = H('c6_4', 'doctors', 'pop', 0.45, 0.3); ev.c6_robots = H('c6_4', 'robots', 'blip', 0.55, -0.3); ev.c6_retire = H('c6_4', 'retirement', 'flip', 0.5, 0); ev.c6_immig = H('c6_4', 'immigration', 'jet', 0.45, 0.3); ev.c6_hard = H('c6_4', 'hard', 'thud', 0.5);
    ev.c6_s4 = S('c6_5');
    ev.c6_other = H('c6_5', 'another', 'whoosh', 0.45); ev.c6_time = H('c6_5', 'time', 'tick', 0.45); ev.c6_money = H('c6_5', 'money', 'coin', 0.45); ev.c6_sch = H('c6_5', 'schooling', 'pen', 0.45); ev.c6_argue = H('c6_5', 'argue', 'boing', 0.45); ev.c6_fast = H('c6_5', 'fast', 'whoosh', 0.4);

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 + 0.05, 'wipe', 0.45); ev.c7_why = H('c7_1', 'fewer', 'thud', 0.5);
    ev.c7_s2 = S('c7_2');
    ev.c7_love = H('c7_2', 'loving', 'heart', 0.5); ev.c7_dying = H('c7_2', 'dying', 'chime', 0.5); ev.c7_cities = H('c7_2', 'cities', 'pop', 0.5, -0.3); ev.c7_choices = H('c7_2', 'choices', 'pop', 0.5, 0); ev.c7_exp = H('c7_2', 'expensive', 'coin', 0.55, 0.3);
    ev.c7_s3 = S('c7_3');
    ev.c7_had = H('c7_3', 'had', 'thud', 0.5); ev.c7_first = H('c7_3', 'first', 'ding', 0.5); ev.c7_choose = H('c7_3', 'choose', 'stamp', 0.6); ev.c7_bigsmall = H('c7_3', 'big', 'pop', 0.45); ev.c7_small = H('c7_3', 'small', 'pop', 0.45);
    ev.c7_s4 = S('c7_4');
    ev.c7_82 = H('c7_4', 'eight', 'tick', 0.5); ev.c7_short = H('c7_4', 'short', 'boing', 0.45); ev.c7_notrun = H('c7_4', 'running', 'scratch', 0.45); ev.c7_shape = H('c7_4', 'shape', 'swell', 0.35); ev.c7_pyr = H('c7_4', 'pyramid', 'pop', 0.55); ev.c7_tower = H('c7_4', 'tower', 'stamp', 0.6);
    ev.c7_s5 = S('c7_5', 0.4);
    ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    ev.c7_like = H('c7_5', 'like', 'pop', 0.6, -0.2); ev.c7_sub = H('c7_5', 'subscribe', 'ding', 0.6, 0.2); ev.c7_ig = H('c7_5', 'instagram', 'pop', 0.55, -0.3); ev.c7_tt = H('c7_5', 'tiktok', 'pop', 0.55, 0.3);
    ev.c7_send = hit(L('c7_5').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
