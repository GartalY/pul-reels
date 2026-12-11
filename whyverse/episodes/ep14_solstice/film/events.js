// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.25) => L(id).t - d;
    const H = (id, w, kind, g = 0.55, pan = 0, n = 0) => hit(Wt(id, w, n), kind, g, pan);
    const Q = (id, w, n = 0) => Wt(id, w, n);
    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.1, 'wind', 0.3);
    ev.c0_dec = H('c0_1', 'twelfth', 'flip', 0.5); ev.c0_set = H('c0_1', 'set', 'swell', 0.4); ev.c0_london = H('c0_1', 'london', 'chime', 0.45);
    ev.c0_351 = H('c0_1', 'three', 'tick', 0.5); ev.c0_earliest = H('c0_1', 'earliest', 'stamp', 0.6);
    ev.c0_s2 = S('c0_2');
    ev.c0_wait = H('c0_2', 'wait', 'scratch', 0.45); ev.c0_short = H('c0_2', 'shortest', 'flip', 0.5); ev.c0_21 = H('c0_2', 'twentyfirst', 'stamp', 0.55);
    ev.c0_morning = H('c0_2', 'darkest', 'flip', 0.5); ev.c0_end = H('c0_2', 'end', 'stamp', 0.55);
    ev.c0_s3 = S('c0_3');
    ev.c0_e = H('c0_3', 'evening', 'pop', 0.55, -0.3); ev.c0_d = H('c0_3', 'day', 'pop', 0.55, 0); ev.c0_m = H('c0_3', 'morning', 'pop', 0.55, 0.3); ev.c0_diff = H('c0_3', 'different', 'ding', 0.5);
    ev.c0_slides = H('c0_3', 'slides', 'drop', 0.45); ev.c0_climbs = H('c0_3', 'climbs', 'rise', 0.4); ev.c0_how = H('c0_3', 'how', 'boing', 0.45);
    ev.c0_s4 = S('c0_4');
    ev.c0_p1 = H('c0_4', 'winter', 'pop', 0.6, -0.3); ev.c0_p2 = H('c0_4', 'stone', 'knock', 0.6, 0); ev.c0_p3 = H('c0_4', 'clock', 'tick', 0.6, 0.3); ev.c0_dis = H('c0_4', 'disagree', 'boing', 0.4);
    ev.c0_s5 = S('c0_5', 0.35); ev.c0_q = H('c0_5', 'darkest', 'thud', 0.5);
    ev.title0 = L('c0_5').end + 0.35;
    ev.titleWords = ['THE SHORTEST DAY', "ISN'T THE", 'DARKEST', 'EVENING'].map((w, i) => ({ w, t: hit(ev.title0 + 0.35 + i * 0.42, 'slam', i === 3 ? 1.0 : 0.6, -0.3 + i * 0.2) }));
    ev.sync_title = ev.titleWords[3].t;
    ev.titleSub = hit(ev.titleWords[3].t + 0.7, 'fwip', 0.4);
    ev.titleBrand = hit(ev.titleWords[3].t + 1.6, 'chime', 0.6);
    ev.titleSol = hit(ev.titleBrand + 0.6, 'boing', 0.35);

    // chapter cards: wipe + number, hook line, card out
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 + 0.05, 'wipe', 0.5); ev[c + '_stamp'] = hit(CH[c].t0 + 0.3, 'slam', 0.75);
      const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45);
      ev[c + '_cardOut'] = h.end + 0.5; hit(ev[c + '_cardOut'] - 0.35, 'wipe', 0.35);
    }
    ev.c1_h = H('c1_1h', 'opposite', 'stamp', 0.5);
    ev.c2_h = H('c2_1h', 'tipped', 'thud', 0.45);
    ev.c3_h = H('c3_1h', 'stone', 'knock', 0.5);
    ev.c4_h = H('c4_1h', 'noon', 'tick', 0.45, 0, 1);
    ev.c5_h = H('c5_1h', 'isnt', 'stamp', 0.5);
    ev.c6_h = H('c6_1h', 'twentyone', 'thud', 0.45);

    // ===== c1 the wrong answer =====
    ev.c1_s1 = ev.c1_cardOut - 0.1;
    ev.c1_circle = H('c1_2', 'circle', 'pen', 0.45); ev.c1_loop = H('c1_2', 'stretched', 'stretch', 0.45); ev.c1_closest = H('c1_2', 'closest', 'whoosh', 0.45); ev.c1_jan = H('c1_2', 'january', 'flip', 0.5);
    ev.c1_third = H('c1_2', 'third', 'flip', 0.5); ev.c1_147 = H('c1_2', 'hundred', 'stamp', 0.55); ev.c1_km = Q('c1_2', 'kilometres');
    ev.c1_s2 = S('c1_3');
    ev.c1_july = H('c1_3', 'july', 'whoosh', 0.45); ev.c1_5m = H('c1_3', 'five', 'stamp', 0.55); ev.c1_7 = H('c1_3', 'seven', 'ding', 0.55); ev.c1_more = Q('c1_3', 'sunlight');
    ev.c1_winter = H('c1_3', 'middle', 'scratch', 0.45);
    ev.c1_s3 = S('c1_4');
    ev.c1_clinch = H('c1_4', 'clincher', 'tick', 0.45); ev.c1_london = H('c1_4', 'london', 'wind', 0.45, -0.4); ev.c1_sydney = H('c1_4', 'sydney', 'chime', 0.5, 0.4);
    ev.c1_same = H('c1_4', 'same', 'pop', 0.5); ev.c1_opp = H('c1_4', 'opposite', 'stamp', 0.6);
    ev.c1_s4 = S('c1_5');
    ev.c1_cant = H('c1_5', 'cant', 'stamp', 0.6); ev.c1_else = H('c1_5', 'else', 'tick', 0.45); ev.c1_lean = H('c1_5', 'leaning', 'stretch', 0.45);

    // ===== c2 the lean =====
    ev.c2_s1 = ev.c2_cardOut - 0.1;
    ev.c2_axis = H('c2_2', 'axis', 'pen', 0.45); ev.c2_235 = H('c2_2', 'twentythree', 'stamp', 0.55); ev.c2_same = H('c2_2', 'same', 'tick', 0.45); ev.c2_star = H('c2_2', 'north', 'shimmer', 0.5);
    ev.c2_s2 = S('c2_3');
    ev.c2_june = H('c2_3', 'june', 'flip', 0.5); ev.c2_towards = H('c2_3', 'towards', 'chime', 0.45); ev.c2_dec = H('c2_3', 'december', 'flip', 0.5); ev.c2_away = H('c2_3', 'away', 'drop', 0.45);
    ev.c2_low = H('c2_3', 'low', 'whoosh', 0.4); ev.c2_slant = H('c2_3', 'slant', 'pen', 0.45);
    ev.c2_s3 = S('c2_4');
    ev.c2_torch = H('c2_4', 'torch', 'click', 0.55); ev.c2_spot = H('c2_4', 'bright', 'ding', 0.5); ev.c2_tilt = H('c2_4', 'tilt', 'stretch', 0.45); ev.c2_dim = H('c2_4', 'dimmer', 'drop', 0.45);
    ev.c2_thin = H('c2_4', 'thin', 'stamp', 0.55);
    ev.c2_s4 = S('c2_5');
    ev.c2_shortd = H('c2_5', 'short', 'tick', 0.45); ev.c2_8h = H('c2_5', 'eight', 'stamp', 0.55); ev.c2_tromso = H('c2_5', 'tromso', 'wind', 0.45); ev.c2_norise = H('c2_5', 'doesnt', 'drop', 0.45);
    ev.c2_nov = H('c2_5', 'november', 'flip', 0.5); ev.c2_jan = H('c2_5', 'january', 'flip', 0.5);
    ev.c2_s5 = S('c2_6');
    ev.c2_weak = H('c2_6', 'weaker', 'stamp', 0.5); ev.c2_fewer = H('c2_6', 'fewer', 'stamp', 0.5); ev.c2_winter = H('c2_6', 'winter', 'slam', 0.55); ev.c2_limit = H('c2_6', 'limit', 'clank', 0.45);

    // ===== c3 the day the Sun stands still =====
    ev.c3_s1 = ev.c3_cardOut - 0.1;
    ev.c3_watch = H('c3_2', 'watch', 'tick', 0.4); ev.c3_autumn = H('c3_2', 'autumn', 'flip', 0.45); ev.c3_south = H('c3_2', 'south', 'whoosh', 0.4);
    ev.c3_slows = H('c3_2', 'slows', 'note1', 0.5); ev.c3_stops = H('c3_2', 'stops', 'note3', 0.55); ev.c3_back = H('c3_2', 'back', 'rise', 0.45);
    ev.c3_s2 = S('c3_3');
    ev.c3_sol = H('c3_3', 'sol', 'stamp', 0.55, -0.3); ev.c3_sist = H('c3_3', 'sistere', 'stamp', 0.55, 0.3); ev.c3_still = H('c3_3', 'still', 'chime', 0.5);
    ev.c3_s3 = S('c3_4');
    ev.c3_ireland = H('c3_4', 'ireland', 'whoosh', 0.4); ev.c3_3200 = H('c3_4', 'thirtytwo', 'flip', 0.5); ev.c3_ng = H('c3_4', 'newgrange', 'knock', 0.55); ev.c3_mound = H('c3_4', 'mound', 'thud', 0.45);
    ev.c3_older = H('c3_4', 'stonehenge', 'pop', 0.5); ev.c3_giza = H('c3_4', 'giza', 'pop', 0.5); ev.c3_window = H('c3_4', 'window', 'knock', 0.45); ev.c3_box = H('c3_4', 'roofbox', 'ding', 0.5);
    ev.c3_s4 = S('c3_5');
    ev.c3_rising = H('c3_5', 'rising', 'swell', 0.45); ev.c3_through = H('c3_5', 'through', 'shimmer', 0.5); ev.c3_19 = H('c3_5', 'nineteenmetre', 'tick', 0.45);
    ev.c3_lights = H('c3_5', 'lights', 'chime', 0.55); ev.c3_17 = H('c3_5', 'seventeen', 'stamp', 0.55);
    ev.c3_s5 = S('c3_6');
    ev.c3_sh = H('c3_6', 'stonehenge', 'knock', 0.5); ev.c3_sunset = H('c3_6', 'sunset', 'swell', 0.4); ev.c3_closely = H('c3_6', 'closely', 'tick', 0.4);
    ev.c3_date = H('c3_6', 'twentyfirst', 'flip', 0.5); ev.c3_time = H('c3_6', 'ten', 'tick', 0.5);
    ev.c3_s6 = S('c3_7');
    ev.c3_shortest = H('c3_7', 'shortest', 'flip', 0.45); ev.c3_nine = H('c3_7', 'nine', 'stamp', 0.55); ev.c3_early = H('c3_7', 'early', 'boing', 0.45);

    // ===== c4 the sliding noon =====
    ev.c4_s1 = ev.c4_cardOut - 0.1;
    ev.c4_highest = H('c4_2', 'highest', 'rise', 0.4); ev.c4_halfway = H('c4_2', 'halfway', 'tick', 0.45); ev.c4_dec1 = H('c4_2', 'first', 'flip', 0.5); ev.c4_1149 = H('c4_2', 'eleven', 'stamp', 0.55);
    ev.c4_s2 = S('c4_3');
    ev.c4_end = H('c4_3', 'end', 'flip', 0.5); ev.c4_1203 = H('c4_3', 'three', 'stamp', 0.55); ev.c4_half = H('c4_3', 'half', 'tick', 0.5); ev.c4_every = H('c4_3', 'every', 'tick', 0.45);
    ev.c4_s3 = S('c4_4');
    ev.c4_bar = H('c4_4', 'bar', 'pen', 0.45); ev.c4_centred = H('c4_4', 'centred', 'tick', 0.45); ev.c4_shorter = H('c4_4', 'shorter', 'shrink', 0.45); ev.c4_slide = H('c4_4', 'sliding', 'whoosh', 0.45); ev.c4_right = H('c4_4', 'right', 'pop', 0.5);
    ev.c4_s4 = S('c4_5');
    ev.c4_early = H('c4_5', 'early', 'flip', 0.45); ev.c4_wins = H('c4_5', 'wins', 'pop', 0.5); ev.c4_slows = H('c4_5', 'slows', 'note1', 0.45); ev.c4_nothing = H('c4_5', 'nothing', 'note0', 0.4);
    ev.c4_doesnt = H('c4_5', 'doesnt', 'stamp', 0.5); ev.c4_12 = H('c4_5', 'twelfth', 'ding', 0.55); ev.c4_later = H('c4_5', 'later', 'rise', 0.45);
    ev.c4_s5 = S('c4_6');
    ev.c4_rise = H('c4_6', 'sunrise', 'tick', 0.45); ev.c4_same = H('c4_6', 'same', 'pop', 0.5); ev.c4_later2 = H('c4_6', 'later', 'drop', 0.45); ev.c4_darker = H('c4_6', 'darker', 'drop', 0.45);
    ev.c4_endd = H('c4_6', 'end', 'stamp', 0.55); ev.c4_week = H('c4_6', 'week', 'tick', 0.45);
    ev.c4_s6 = S('c4_7');
    ev.c4_real = H('c4_7', 'real', 'tick', 0.45); ev.c4_why = H('c4_7', 'why', 'boing', 0.45);

    // ===== c5 the extra thirty seconds =====
    ev.c5_s1 = ev.c5_cardOut - 0.1;
    ev.c5_turns = H('c5_2', 'turns', 'spin', 0.45); ev.c5_2356 = H('c5_2', 'twentythree', 'stamp', 0.55); ev.c5_moves = H('c5_2', 'moves', 'whoosh', 0.4);
    ev.c5_more = H('c5_2', 'more', 'tick', 0.45); ev.c5_4 = H('c5_2', 'four', 'stamp', 0.55); ev.c5_spot = H('c5_2', 'spot', 'ding', 0.5);
    ev.c5_s2 = S('c5_3');
    ev.c5_avg = H('c5_3', 'average', 'tick', 0.45); ev.c5_jan = H('c5_3', 'january', 'flip', 0.5); ev.c5_fast = H('c5_3', 'fastest', 'jet', 0.5); ev.c5_catch = H('c5_3', 'catch', 'pop', 0.5);
    ev.c5_s3 = S('c5_4');
    ev.c5_tilt = H('c5_4', 'tilt', 'stretch', 0.45); ev.c5_drift = H('c5_4', 'drift', 'whoosh', 0.4); ev.c5_along = H('c5_4', 'straight', 'tick', 0.45); ev.c5_slant = H('c5_4', 'slanting', 'pen', 0.4); ev.c5_again = H('c5_4', 'again', 'pop', 0.5);
    ev.c5_s4 = S('c5_5');
    ev.c5_both = H('c5_5', 'both', 'pop', 0.5); ev.c5_30 = H('c5_5', 'thirty', 'stamp', 0.6); ev.c5_clocks = H('c5_5', 'clocks', 'tick', 0.45); ev.c5_exactly = H('c5_5', 'exactly', 'tick', 0.45);
    ev.c5_falls = H('c5_5', 'falls', 'drop', 0.45); ev.c5_behind = H('c5_5', 'behind', 'tick', 0.45);
    ev.c5_s5 = S('c5_6');
    ev.c5_slide = H('c5_6', 'slide', 'whoosh', 0.45); ev.c5_london = H('c5_6', 'london', 'pop', 0.5); ev.c5_equator = H('c5_6', 'equator', 'pen', 0.45); ev.c5_nov = H('c5_6', 'november', 'flip', 0.5);
    ev.c5_s6 = S('c5_7');
    ev.c5_seasons = H('c5_7', 'seasons', 'pop', 0.5); ev.c5_plus = H('c5_7', 'plus', 'pop', 0.5); ev.c5_shuffle = H('c5_7', 'shuffle', 'flip', 0.5); ev.c5_diff = H('c5_7', 'different', 'boing', 0.45);

    // ===== c6 other worlds =====
    ev.c6_s1 = ev.c6_cardOut - 0.1;
    ev.c6_uranus = H('c6_2', 'uranus', 'shimmer', 0.5); ev.c6_98 = H('c6_2', 'ninetyeight', 'stamp', 0.55); ev.c6_side = H('c6_2', 'side', 'spin', 0.45); ev.c6_84 = H('c6_2', 'eightyfour', 'stamp', 0.55);
    ev.c6_s2 = S('c6_3');
    ev.c6_quarter = H('c6_3', 'quarter', 'tick', 0.45); ev.c6_pole = H('c6_3', 'pole', 'chime', 0.5); ev.c6_dark = H('c6_3', 'dark', 'drop', 0.45); ev.c6_21 = H('c6_3', 'twentyone', 'stamp', 0.55);
    ev.c6_coll = H('c6_3', 'collision', 'impact', 0.5); ev.c6_knock = H('c6_3', 'knocked', 'thud', 0.45);
    ev.c6_s3 = S('c6_4');
    ev.c6_fixed = H('c6_4', 'fixed', 'scratch', 0.4); ev.c6_41k = H('c6_4', 'fortyone', 'flip', 0.5); ev.c6_221 = H('c6_4', 'twentytwo', 'tick', 0.5); ev.c6_245 = H('c6_4', 'twentyfour', 'tick', 0.5); ev.c6_shrink = H('c6_4', 'shrinking', 'shrink', 0.45);
    ev.c6_s4 = S('c6_5');
    ev.c6_sharp = H('c6_5', 'sharp', 'pop', 0.5); ev.c6_ice = H('c6_5', 'ice', 'ice', 0.55); ev.c6_tiny = H('c6_5', 'tiny', 'tick', 0.45); ev.c6_enorm = H('c6_5', 'enormous', 'slam', 0.6);

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 + 0.05, 'wipe', 0.45); ev.c7_q = H('c7_1', 'darkest', 'thud', 0.5);
    ev.c7_s2 = S('c7_2');
    ev.c7_dist = H('c7_2', 'distance', 'scratch', 0.5); ev.c7_closest = H('c7_2', 'closest', 'whoosh', 0.4); ev.c7_lean = H('c7_2', 'lean', 'stretch', 0.45); ev.c7_235 = H('c7_2', 'twentythree', 'stamp', 0.55);
    ev.c7_slant = H('c7_2', 'slant', 'pen', 0.4); ev.c7_shrink = H('c7_2', 'shrink', 'shrink', 0.4);
    ev.c7_s3 = S('c7_3');
    ev.c7_shuffle = H('c7_3', 'shuffle', 'flip', 0.45); ev.c7_orbit = H('c7_3', 'stretched', 'whoosh', 0.4); ev.c7_30 = H('c7_3', 'thirty', 'stamp', 0.55); ev.c7_slides = H('c7_3', 'slides', 'whoosh', 0.45); ev.c7_drags = H('c7_3', 'drags', 'stretch', 0.45);
    ev.c7_s4 = S('c7_4');
    ev.c7_good = H('c7_4', 'good', 'chime', 0.5); ev.c7_passed = H('c7_4', 'passed', 'ding', 0.5); ev.c7_12 = H('c7_4', 'twelfth', 'flip', 0.5); ev.c7_since = H('c7_4', 'since', 'tick', 0.4);
    ev.c7_later = H('c7_4', 'later', 'rise', 0.45); ev.c7_light = H('c7_4', 'light', 'shimmer', 0.5); ev.c7_arrives = H('c7_4', 'arrives', 'stamp', 0.55);
    ev.c7_s5 = S('c7_5', 0.4);
    ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    ev.c7_like = H('c7_5', 'like', 'pop', 0.6, -0.2); ev.c7_sub = H('c7_5', 'subscribe', 'ding', 0.6, 0.2); ev.c7_ig = H('c7_5', 'instagram', 'pop', 0.55, -0.3); ev.c7_tt = H('c7_5', 'tiktok', 'pop', 0.55, 0.3);
    ev.c7_send = hit(L('c7_5').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
