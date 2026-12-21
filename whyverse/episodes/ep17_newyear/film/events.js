// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.25) => L(id).t - d;
    // E(line, 'name:word:kind:gain:n', …) -> ev[ch_name] at the n-th word starting with `word`
    const E = (id, ...list) => { const c = id.slice(0, 2); for (const s of list) { const [name, w, kind, g = 0.5, n = 0] = s.split(':'); const t = Wt(id, w, +n); if (c + '_' + name in ev && name !== 'y') console.log('DUP', id, name); ev[c + '_' + name] = kind ? hit(t, kind, +g) : t; } };
    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.15, 'shimmer', 0.3);
    E('c0_1', 'night:last:chime:0.4', 'bil:billions:pop', 'clock:clock:tick', 'count:count:tick', 'back:backwards:tick', 'ten:ten:ding:0.6');
    for (let i = 0; i < 4; i++) hit(ev.c0_count + i * 0.42, 'tick', 0.45);
    ev.c0_s2 = S('c0_2'); E('c0_2', 'look:look:whoosh:0.4', 'noth:nothing:drop:0.45', 'sol:solstice:stamp:0.45', 'sea:season:scratch:0.4', 'star:star:scratch:0.4', 'earth:earth:flow:0.4');
    ev.c0_s3 = S('c0_3'); E('c0_3', 'who:who:knock', 'mid:ordinary:creak', 'edge:edge:thud');
    ev.c0_s4 = S('c0_4'); E('c0_4', 'war:war:clank', 'dict:dictator:pop', 'pope:pope:chime', 'days:ten:flutter');
    ev.c0_s4b = Wt('c0_4', 'never') + 1.25; E('c0_4', 'clue:clue:shimmer', 'dec:december:slam:0.6', 'means:means:tick', 'ten2:ten:stamp:0.6:1');
    ev.c0_s5 = S('c0_5'); E('c0_5', 'p1:twelfth:pop', 'p2:four:pop:0.5:0', 'p3:washington:pop', 'p4:twofaced:pop');
    ev.c0_s6 = S('c0_6', 0.35); E('c0_6', 'jan:january:thud');
    ev.title0 = L('c0_6').end + 0.35;
    ev.titleWords = ['WHY DOES THE YEAR', 'START ON', 'JANUARY 1?'].map((w, i) => ({ w, t: hit(ev.title0 + 0.35 + i * 0.5, 'slam', i === 2 ? 1.0 : 0.65, -0.3 + i * 0.3) }));
    ev.sync_title = ev.titleWords[2].t;
    ev.titleSub = hit(ev.titleWords[2].t + 0.7, 'fwip', 0.4);
    ev.titleBrand = hit(ev.titleWords[2].t + 1.6, 'chime', 0.6);
    ev.titleJ = hit(ev.titleBrand + 0.5, 'harp', 0.4);
    // chapter cards: wipe + number, hook line, card out
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) {
      ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 + 0.05, 'wipe', 0.5); ev[c + '_stamp'] = hit(CH[c].t0 + 0.3, 'slam', 0.75);
      const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45);
      ev[c + '_cardOut'] = h.end + 0.5; hit(ev[c + '_cardOut'] - 0.35, 'wipe', 0.35);
    }
    E('c1_1h', 'h:two:boing:0.4'); E('c2_1h', 'h:army:clank:0.4'); E('c3_1h', 'h:four:stamp:0.5'); E('c4_1h', 'h:three:chime:0.5'); E('c5_1h', 'h:never:vanish:0.5'); E('c6_1h', 'h:also:boing:0.4');

    // ===== c1 the year with a hole in it =====
    ev.c1_s1 = ev.c1_cardOut - 0.1;
    E('c1_2', 'm0:september:flip', 'n0:seven:note0:0.5:0', 'm1:october:flip', 'n1:eight:note1', 'm2:november:flip', 'n2:nine:note2', 'm3:december:flip', 'n3:ten:note3', 'wall:wall:whoosh', 'r0:nine:stamp:0.4:1', 'r1:ten:stamp:0.4:1', 'r2:eleven:stamp:0.4', 'r3:twelve:stamp:0.55');
    ev.c1_s2 = S('c1_3'); E('c1_3', 'told:told:brush', 'ten:ten:type', 'mar:march:stamp', 'spr:spring:bubble', 'mars:mars:clank', 'war:war:thud:0.5');
    ev.c1_s3 = S('c1_4'); E('c1_4', 'tenb:ten:tick', 'n304:three:coin', 'win:winter:wind:0.5', 'sleep:asleep:yawn:0.35', 'nob:nobody:scratch:0.4', 'hole:hole:drop:0.6');
    ev.c1_s4 = S('c1_5'); E('c1_5', 'numa:numa:chime', 'fill:filled:whoosh', 'jan:january:stamp:0.5:0', 'feb:february:stamp');
    ev.c1_s5 = Wt('c1_5', 'janus') - 0.95; E('c1_5', 'janus:janus:harp:0.45', 'door:doors:creak', 'back:back:fwip', 'ahead:ahead:fwip');
    ev.c1_s6 = S('c1_6'); E('c1_6', 'host:host:chime', 'cent:centuries:tick', 'his:his:scratch:0.4', 'some:somebody:knock', 'hurry:hurry:zip');

    // ===== c2 the war that couldn't wait =====
    ev.c2_s1 = ev.c2_cardOut - 0.1;
    E('c2_2', 'num:number:scratch:0.35', 'cons:consuls:chime', 'twelve:twelve:tick', 'mar:fifteenth:stamp:0.55');
    ev.c2_s2 = S('c2_3'); E('c2_3', 'troub:trouble:thud', 'spain:spain:shimmer', 'seg:segeda:pop', 'wall:wall:knock', 'stop:stop:stamp:0.55', 'no:no:slam:0.5');
    ev.c2_s2b = Wt('c2_3', 'segeda') + 1.05; E('c2_3', 'war:war:horn:0.4');
    for (let i = 0; i < 6; i++) hit(ev.c2_wall + i * 0.22, 'knock', 0.28);
    ev.c2_s3 = S('c2_4'); E('c2_4', 'nob:quintus:chime', 'march:march:knock', 'wait:waiting:tick', 'y153:one:flip', 'move:moved:zip', 'ten:ten:type', 'jan:january:slam:0.6');
    ev.c2_s4 = S('c2_5'); E('c2_5', 'pay:pay:tick', 'not:not:scratch:0.45', 'march2:marched:type:0.35', 'amb:ambush:thud:0.5', 'six:six:drop:0.4');
    ev.c2_s5 = Wt('c2_5', 'then') - 0.25; E('c2_5', 'num2:numantia:knock', 'ele:elephants:horn:0.45', 'panic:panicked:screech:0.3', 'charge:charged:crash:0.45');
    ev.c2_s6 = S('c2_6'); E('c2_6', 'dis:disaster:thud', 'stay:stayed:stamp:0.55', 'two:two:whoosh', 'you:you:pop', 'one:one:ding');
    ev.c2_s7 = S('c2_7'); E('c2_7', 'prob:problem:tick', 'fall:falling:crack:0.55', 'apart:apart:crash:0.4');

    // ===== c3 the longest year in history =====
    ev.c3_s1 = ev.c3_cardOut - 0.1;
    E('c3_2', 'n355:three:stamp', 'ten:ten:tick', 'sun:suns:shimmer', 'slip:slip:zip:0.4', 'extra:extra:pop');
    ev.c3_s2 = S('c3_3'); E('c3_3', 'pol:politicians:boing:0.4', 'str:stretch:stretch', 'fr:friend:pop', 'skip:skip:shrink:0.4', 'riv:rival:thud:0.45');
    ev.c3_s2b = Wt('c3_3', 'by') - 0.25; E('c3_3', 'cae:caesar:chime', 'three:three:flutter', 'harv:harvest:brush', 'nol:longer:scratch:0.4:1');
    ev.c3_s3 = S('c3_4'); E('c3_4', 'cae2:caesar:chime', 'sos:sosigenes:chime', 'once:once:thud', 'pour:poured:pour:0.5', 'n445:four:stamp:0.65', 'writer:writer:pen', 'conf:confusion:boing:0.4');
    ev.c3_s4 = S('c3_5'); E('c3_5', 'n365:three:ding', 'leap:leap:boing:0.4', 'morn:morning:shimmer', 'jan:january:slam:0.6');
    ev.c3_s5 = S('c3_6'); E('c3_6', 'imp:impressed:tick', 'con:constellation:shimmer', 'rise:rise:rise:0.4', 'cic:cicero:chime', 'ord:ordered:stamp:0.55');
    ev.c3_s6 = S('c3_7'); E('c3_7', 'four:fourteen:type', 'mar:fifteenth:thud:0.6', 'day:day:drop:0.4', 'cons:consuls:tick');

    // ===== c4 three years in one spring =====
    ev.c4_s1 = ev.c4_cardOut - 0.1;
    E('c4_2', 'pag:pagan:boing:0.35', 'wan:wander:flutter', 'chr:christmas:chime', 'mar:march:pop', 'eas:easter:bubble', 'same:same:zip:0.4');
    ev.c4_s2 = S('c4_3'); E('c4_3', 'mer:merchant:pop', 'ven:venice:chime:0.5:0', 'first:first:flip', 'nyd:new:ding', 'hap:happy:shimmer:0.5', 'y:fortyfive:stamp:0.6');
    ev.c4_s3 = S('c4_4'); E('c4_4', 'flo:florence:chime', 'tw:twentyfifth:flip', 'y:fortyfour:stamp:0.6', 'last:last:rewind:0.4');
    ev.c4_f45 = ev.c4_y; ev.c4_y44 = Wt('c4_4', 'fortyfour'); ev.c4_y45 = Wt('c4_3', 'fortyfive');
    ev.c4_s4 = S('c4_5'); E('c4_5', 'rest:rests:yawn:0.35', 'pisa:pisa:chime:0.5:0', 'full:full:tick', 'y46:fortysix:stamp:0.65');
    ev.c4_s4b = Wt('c4_5', 'carries') - 0.2;
    ev.c4_s5 = S('c4_6'); E('c4_6', 'a:three:note0:0.5:0', 'b:one:note2', 'c:three:note4:0.5:1', 'tm:machine:zap:0.35', 'feet:feet:type:0.35');
    ev.c4_s6 = S('c4_7'); E('c4_7', 'back:back:whoosh', 'sp:spain:stamp:0.45', 'fr:france:stamp:0.45', 'sc:scotland:stamp:0.45');
    ev.c4_s7 = Wt('c4_7', 'but') - 0.25; E('c4_7', 'grow:growing:rise:0.35', 'elev:eleven:tick:0.6', 'time:time:tick:0.6');

    // ===== c5 the ten missing days =====
    ev.c5_s1 = ev.c5_cardOut - 0.1;
    E('c5_2', 'n365:three:stamp:0.4', 'real:real:shimmer', 'elev:eleven:tick:0.6', 'noth:nothing:drop:0.35', 'day:whole:thud', 'n128:hundred:coin:0.5:1');
    ev.c5_s2 = S('c5_3'); E('c5_3', 'spr:spring:bubble', 'ten:ten:zip:0.4', 'eas:easter:pop', 'prob:problem:boing:0.4');
    ev.c5_s3 = S('c5_4'); E('c5_4', 'pope:pope:chime', 'bed:bed:yawn:0.35', 'four:fourth:flip', 'wake:wake:alarm:0.25', 'fif:fifteenth:slam:0.6');
    ev.c5_s4 = S('c5_5'); E('c5_5', 'tenb:ten:tick', 'del:deleted:vanish:0.55');
    ev.c5_s4b = Wt('c5_5', 'rule') - 0.2; E('c5_5', 'rule:rule:pen', 'fourh:four:stamp:0.5', 'y2000:two:ding', 'y2100:twentyone:scratch:0.45');
    ev.c5_s5 = S('c5_6'); E('c5_6', 'works:works:chime', 'one:one:tick', 'three:three:shimmer');
    ev.c5_s6 = S('c5_7'); E('c5_7', 'sp:spain:pop', 'pt:portugal:pop', 'pl:poland:pop', 'it:italy:pop', 'brit:britain:thud', 'pope2:pope:boing:0.4', 'n170:hundred:flutter:0.45');

    // ===== c6 the man who was born twice =====
    ev.c6_s1 = ev.c6_cardOut - 0.1;
    E('c6_2', 'born:born:chime', 'vir:virginia:pop', 'elev:eleventh:flip', 'y31:thirtyone:stamp:0.5', 'chg:changed:tick', 'mar:twentyfifth:ding');
    ev.c6_s2 = S('c6_3'); E('c6_3', 'y52:fiftytwo:stamp:0.5', 'jan:january:slam:0.45', 'elevb:eleven:tick', 'van:vanished:vanish:0.5');
    ev.c6_s2b = Wt('c6_3', 'and', 2) - 0.25; E('c6_3', 'bd:birthday:shimmer', 'y22:twentysecond:flip', 'y32:thirtytwo:stamp:0.6');
    ev.c6_s3 = S('c6_4'); E('c6_4', 'riot:rioted:crash:0.35', 'give:give:knock', 'days:days:thud:0.45');
    ev.c6_s3b = Wt('c6_4', 'but') - 0.25; E('c6_4', 'rec:records:flip', 'no:no:stamp:0.6', 'leg:legend:brush', 'hog:william:chime');
    ev.c6_s4 = S('c6_5'); E('c6_5', 'jp:japan:stamp:0.45', 'ru:russia:stamp:0.45', 'gr:greece:stamp:0.45');
    ev.c6_s5 = S('c6_6'); E('c6_6', 'only:only:tick', 'lun:lunar:chime', 'moon:moon:shimmer', 'now:nowruz:harp:0.45', 'equ:equinox:ding', 'marb:march:pop', 'rom:romans:stamp:0.5');

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 + 0.05, 'wipe', 0.45); E('c7_1', 'jan:january:thud', 'not:not:scratch:0.45', 'sky:sky:shimmer');
    ev.c7_s2 = S('c7_2'); E('c7_2', 'r1:one:note0:0.55', 'r2:two:note2:0.55', 'r3:three:note4:0.55', 'copy:copied:flutter:0.45');
    ev.c7_s3 = S('c7_3'); E('c7_3', 'janus:janus:harp:0.4', 'ovid:ovid:chime', 'cold:cold:wind:0.4', 'spr:spring:bubble', 'old:old:drop:0.45', 'neu:new:rise:0.45');
    ev.c7_s3b = Wt('c7_3', 'janus', 1) - 0.25;
    ev.c7_s4 = S('c7_4'); E('c7_4', 'late:late:boing:0.45');
    ev.c7_s4b = Wt('c7_4', 'the', 1) - 0.25; E('c7_4', 'line:line:scratch:0.35', 'we:we:pen:0.6', 'morn:morning:shimmer:0.55', 'beg:beginning:creak:0.5');
    ev.c7_s5 = S('c7_5', 0.4); ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    E('c7_5', 'like:like:pop:0.6', 'sub:subscribe:ding:0.6', 'ig:instagram:pop:0.55', 'tt:tiktok:pop:0.55', 'hap:happy:harp:0.45');
    ev.c7_send = hit(L('c7_5').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
