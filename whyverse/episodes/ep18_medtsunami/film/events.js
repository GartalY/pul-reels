// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.22) => L(id).t - d;
    // E(line, 'name:word:kind:gain:n', …) -> ev[ch_name] at the n-th word starting with `word`
    const E = (id, ...list) => { const c = id.slice(0, 2); for (const s of list) { const [name, w, kind, g = 0.5, n = 0] = s.split(':'); const t = Wt(id, w, +n); if (c + '_' + name in ev) console.log('DUP', id, name); ev[c + '_' + name] = kind ? hit(t, kind, +g) : t; } };
    const cut = (name, t, kind = 'flutter', g = 0.32) => { ev[name] = t; if (kind) hit(t - 0.25, kind, g); };

    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.2, 'shimmer', 0.35); hit(0.9, 'flow', 0.35);
    E('c0_1', 'sun:sun:chime:0.4', 'alex:alexandria:pop', 'sea:sea:drain:0.6', 'gone:gone:drop:0.5');
    cut('c0_s2', S('c0_2')); E('c0_2', 'day:twentyfirst:stamp:0.5', 'mud:mud:squish:0.4', 'side:sides:creak:0.5');
    cut('c0_s2b', Wt('c0_2', 'where') - 0.15); E('c0_2', 'mount:mountains:rise:0.35', 'walk:walk:type:0.35', 'pick:pick:pop:0.4', 'hands:hands:chime:0.35');
    cut('c0_s3', S('c0_3'), null); E('c0_3', 'back:back:impact:0.6', 'over:over:drop:0.35', 'ships:ships:creak:0.5', 'roofs:roofs:thud:0.6', 'n200:two:tick:0.5', 'horror:horror:thud:0.6');
    cut('c0_s3b', Wt('c0_3', 'there') - 0.1);
    cut('c0_s4', S('c0_4')); E('c0_4', 'jump:jump:zip:0.4', 'bed:sunbeds:pop:0.5', 'ice:ice:pop:0.5', 'sail:sailboats:pop:0.5', 'un:unesco:chime:0.5');
    cut('c0_s4b', Wt('c0_4', 'within') - 0.2); E('c0_4', 'yrs:thirty:flip:0.5', 'one:one:tick:0.5', 'hund:hundred:stamp:0.7');
    cut('c0_s5', S('c0_5')); E('c0_5', 'p1:calm:note0:0.6', 'p2:one:note1:0.6', 'p3:without:note3:0.6', 'p4:song:note4:0.6');
    cut('c0_s6', S('c0_6', 0.3)); E('c0_6', 'inev:inevitable:thud:0.5');
    ev.title0 = L('c0_6').end + 0.3;
    ev.titleWords = ['WHY A', 'MEDITERRANEAN TSUNAMI', 'IS “INEVITABLE”'].map((w, i) => ({ w, t: hit(ev.title0 + 0.5 + i * 0.5, 'slam', i === 2 ? 1.0 : 0.65, -0.3 + i * 0.3) }));
    ev.sync_title = ev.titleWords[2].t; ev.titleSub = hit(ev.titleWords[2].t + 0.6, 'fwip', 0.4); ev.titleBrand = hit(ev.titleWords[2].t + 1.4, 'chime', 0.6); ev.titleJ = hit(ev.titleBrand + 0.4, 'harp', 0.4);
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) { ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 - 0.3, 'flutter', 0.45); ev[c + '_stamp'] = hit(CH[c].t0 + 0.4, 'slam', 0.7); const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45); ev[c + '_cardOut'] = h.end + 0.42; hit(ev[c + '_cardOut'] - 0.3, 'flutter', 0.35); }
    E('c1_1h', 'h:top:bubble:0.4'); E('c2_1h', 'h:shrinking:creak:0.4'); E('c3_1h', 'h:twenty:stamp:0.45'); E('c4_1h', 'h:never:tick:0.5'); E('c5_1h', 'h:ten:tick:0.6'); E('c6_1h', 'h:seven:chime:0.5');

    // ===== c1 the wave you can't see =====
    ev.c1_s1 = ev.c1_cardOut; E('c1_2', 'claw:claw:splash:0.5', 'foam:foam:bubble:0.35', 'hok:hokusais:chime:0.5', 'not:not:scratch:0.5', 'rogue:rogue:stamp:0.5', 'far:far:whoosh:0.35');
    cut('c1_s2', S('c1_3')); E('c1_3', 'wind:wind:wind:0.5', 'skin:skin:tick:0.4');
    cut('c1_s2b', Wt('c1_3', 'a', 1) - 0.2); E('c1_3', 'jumps:jumps:boom:0.6', 'lifts:lifts:rise:0.5', 'whole:whole:stamp:0.4');
    cut('c1_s3', S('c1_4')); E('c1_4', 'less:less:tick:0.5', 'long:hundreds:stretch:0.4', 'fast:fast:jet:0.5', 'jet:jet:chime:0.4');
    cut('c1_s4', S('c1_5')); E('c1_5', 'front:front:brake:0.35', 'forty:forty:stamp:0.45', 'back:back:whoosh:0.45', 'piles:piles:rise:0.45');
    cut('c1_s4b', Wt('c1_5', 'and', 1) - 0.2); E('c1_5', 'curl:curl:scratch:0.4', 'keeps:keeps:flow:0.6', 'mins:minutes:tick:0.5');
    cut('c1_s5', S('c1_6')); E('c1_6', 'one:one:stamp:0.45', 'fift:fifteen:splash:0.45', 'knock:knock:thud:0.5', 'sixty:sixty:splash:0.5', 'carry:carry:creak:0.5');
    cut('c1_s6', S('c1_7')); E('c1_7', 'floor:floor:thud:0.35', 'push:pushing:creak:0.5', 'long2:long:tick:0.4');

    // ===== c2 the sea that is closing =====
    ev.c2_s1 = ev.c2_cardOut; E('c2_2', 'af:africa:zip:0.4', 'five:five:stamp:0.45', 'crete:crete:chime:0.45', 'dives:dives:drop:0.45', 'n35:thirtyfive:stamp:0.55');
    cut('c2_s1b', Wt('c2_2', 'roughly') - 0.2); E('c2_2', 'nail:fingernails:pop:0.45');
    cut('c2_s2', S('c2_3')); E('c2_3', 'stuck:stuck:clank:0.5', 'bends:bends:creak:0.5', 'cent:centuries:type:0.35', 'snap:snaps:impact:0.65');
    cut('c2_s3', S('c2_4')); E('c2_4', 'boats:boats:pop:0.4', 'phal:phalasarna:chime:0.5', 'today:today:rise:0.45', 'six:six:stamp:0.55', 'dry:dry:thud:0.35');
    cut('c2_s4', S('c2_5')); E('c2_5', 'line:line:pen:0.5', 'nine:nine:stamp:0.5');
    cut('c2_s4b', Wt('c2_5', 'many') - 0.2); E('c2_5', 'one2:connect:flip:0.45', 'newer:newer:flip:0.45', 'sev:several:tick:0.45', 'both:both:stamp:0.5');
    cut('c2_s5', S('c2_6')); E('c2_6', 'y1303:thirteen:stamp:0.5', 'sent:sent:flow:0.5', 'again:again:thud:0.4', 'arc:arc:pen:0.45', 'n800:eight:stamp:0.55');
    cut('c2_s6', S('c2_7')); E('c2_7', 'avg:average:tick:0.5', 'app:appointment:scratch:0.45', 'twist:twist:boing:0.4', 'giant:giant:drop:0.4');

    // ===== c3 the tsunamis we forgot =====
    ev.c3_s1 = ev.c3_cardOut; E('c3_2', 'y1908:nineteen:stamp:0.45', 'clock:twenty:tick:0.5', 'shakes:shakes:truck:0.7', 'n37:thirtyseven:type:0.35', 'run:run:type:0.35', 'front:seafront:drop:0.4');
    cut('c3_s2', S('c3_3')); E('c3_3', 'ten:ten:tick:0.5', 'arr:arrives:flow:0.7', 'twelve:twelve:rise:0.4', 'n75:seventyfive:bell:0.35');
    cut('c3_s3', S('c3_4')); E('c3_4', 'y56:fiftysix:stamp:0.45', 'amo:amorgos:chime:0.45', 'climb:climbs:splash:0.5', 'n20:twenty:stamp:0.45', 'shep:shepherds:pop:0.4');
    cut('c3_s4', S('c3_5')); E('c3_5', 'y03:three:stamp:0.45', 'alg:algeria:boom:0.45', 'fifty:fifty:type:0.4', 'span:spanish:chime:0.4');
    cut('c3_s4b', Wt('c3_5', 'harbors') - 0.2); E('c3_5', 'drain:drain:drain:0.55', 'fill:fill:splash:0.5', 'pile:pile:crash:0.45');
    cut('c3_s5', S('c3_6')); E('c3_6', 'y20:twenty:stamp:0.4', 'samos:samos:thud:0.4', 'push:pushes:flow:0.6', 'woman:woman:bell:0.3');
    cut('c3_s6', S('c3_7')); E('c3_7', 'map:map:flutter:0.45', 'pac:pacific:chime:0.4', 'hund:hundred:stamp:0.5', 'mon:monster:scratch:0.45', 'one:one:stamp:0.55:1', 'some:somewhere:shimmer:0.4', 'life:lifetime:tick:0.45');
    cut('c3_s7', S('c3_8')); E('c3_8', 'shake:shakes:truck:0.5', 'noshake:no:vanish:0.45');

    // ===== c4 the wave without an earthquake =====
    ev.c4_s1 = ev.c4_cardOut; E('c4_2', 'nice:nice:chime:0.45', 'work:workers:clank:0.4', 'sudden:suddenly:tick:0.5', 'slide:slides:crash:0.55');
    cut('c4_s2', S('c4_3')); E('c4_3', 'race:races:flow:0.6', 'follow:follows:drain:0.45');
    cut('c4_s2b', Wt('c4_3', 'soon') - 0.2); E('c4_3', 'three:three:stamp:0.45', 'hit:hit:splash:0.6', 'ant:antibes:pop:0.4', 'eight:eight:bell:0.3');
    cut('c4_s3', S('c4_4')); E('c4_4', 'arg:argue:boing:0.35', 'site:building:clank:0.4', 'floor:floor:thud:0.4', 'big:big:stamp:0.5', 'fast:fast:zip:0.45', 'water:water:splash:0.5');
    cut('c4_s4', S('c4_5')); E('c4_5', 'land:landslide:thud:0.4', 'volc:volcano:boom:0.45', 'y02:two:stamp:0.4:1', 'strom:stromboli:chime:0.4', 'slid:slid:crash:0.5', 'climb:climbed:splash:0.55', 'ten:ten:stamp:0.45');
    cut('c4_s5', S('c4_6')); E('c4_6', 'weak:weak:tick:0.45', 'good:good:chime:0.35', 'hear:hearing:truck:0.55', 'quiet:quiet:vanish:0.35', 'hard:harder:scratch:0.4');
    cut('c4_s6', S('c4_7')); E('c4_7', 'time:time:tick:0.6', 'have:have:tick:0.6');

    // ===== c5 the ten-minute sea =====
    ev.c5_s1 = ev.c5_cardOut; E('c5_2', 'small:small:shrink:0.35', 'faults:faults:crack:0.4', 'riv:riviera:boom:0.45', 'ten:ten:stamp:0.55', 'afr:africa:boom:0.4', 'ninety:ninety:stamp:0.45');
    cut('c5_s2', S('c5_3')); E('c5_3', 'nob:nobody:wind:0.35', 'date:twentysixth:tick:0.45', 'cross:crossed:flow:0.6', 'dead:thirty:bell:0.35', 'never:never:drop:0.35');
    cut('c5_s3', S('c5_4')); E('c5_4', 'five:five:ding:0.45', 'fr:france:note0:0.6', 'it:italy:note1:0.6', 'gr:greece:note2:0.6', 'tr:turkey:note3:0.6', 'pt:portugal:note4:0.6', 'jumps:jumps:boom:0.45', 'alarm:alarm:alarm:0.3');
    cut('c5_s4', S('c5_5')); E('c5_5', 'two:two:tick:0.5', 'alarm2:alarm:alarm:0.25', 'fift:fifteen:stamp:0.45', 'wave:wave:splash:0.45', 'ten2:ten:stamp:0.55', 'wins:wins:impact:0.45');
    cut('c5_s5', S('c5_6')); E('c5_6', 'n800:eight:stamp:0.5', 'way:way:zip:0.4');
    cut('c5_s5b', Wt('c5_6', 'because') - 0.2); E('c5_6', 'siren:siren:alarm:0.3', 'pers:person:chime:0.5', 'look:looking:pop:0.35');
    cut('c5_s6', S('c5_7')); E('c5_7', 'isl:island:chime:0.45', 'girl:girl:pop:0.45');

    // ===== c6 the song that saved an island =====
    ev.c6_s1 = ev.c6_cardOut; E('c6_2', 'sim:simeulue:chime:0.5', 'eq:earthquake:boom:0.55');
    cut('c6_s1b', Wt('c6_2', 'in', 2) - 0.2); E('c6_2', 'eight:eight:stamp:0.55', 'sir:siren:scratch:0.4', 'mes:message:scratch:0.4', 'wait:waited:type:0.35');
    cut('c6_s2', S('c6_3')); E('c6_3', 'smong:smong:slam:0.55', 'ocean:ocean:flow:0.5', 'y1907:nineteen:stamp:0.45', 'part:part:bell:0.3', 'story:stories:brush:0.4', 'lull:lullabies:harp:0.45');
    cut('c6_s3', S('c6_4')); E('c6_4', 'shake:shakes:truck:0.45', 'pull:pulls:drain:0.45', 'fish:fish:scratch:0.45', 'hills:hills:note4:0.6', 'n97:ninetyseven:type:0.4', 'gran:grandmothers:harp:0.4');
    cut('c6_s3b', Wt('c6_4', 'and', 1) - 0.2); E('c6_4', 'ran:ran:type:0.45');
    cut('c6_s4', S('c6_5')); E('c6_5', 'thai:thailand:chime:0.45', 'girl:girl:pop:0.4', 'froth:froth:sizzle:0.4', 'higher:higher:flow:0.5', 'tilly:tilly:chime:0.45');
    cut('c6_s4b', Wt('c6_5', 'two') - 0.2); E('c6_5', 'geo:geography:chalk:0.5');
    cut('c6_s4c', Wt('c6_5', 'she', 1) - 0.2); E('c6_5', 'warn:warned:pop:0.45', 'clear:cleared:type:0.45', 'n100:hundred:stamp:0.55');
    cut('c6_s5', S('c6_6')); E('c6_6', 'myth:myth:scratch:0.45', 'pull2:pull:drain:0.4', 'rise:rising:rise:0.45', 'roar:roar:truck:0.8');

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 - 0.3, 'flutter', 0.4); E('c7_1', 'inev:inevitable:thud:0.45', 'mov:moving:creak:0.5', 'a1:again:note0:0.6', 'a2:again:note2:0.6:1', 'a3:again:note4:0.6:2');
    cut('c7_s2', S('c7_2')); E('c7_2', 'wave:wave:splash:0.6', 'not:not:scratch:0.5', 'dis:disaster:vanish:0.5');
    cut('c7_s3', S('c7_3')); E('c7_3', 'les:lesson:harp:0.4', 'hard:hard:truck:0.5', 'long:long:tick:0.4', 'drop:drops:drain:0.45', 'rise:rises:rise:0.45', 'roar:roars:truck:0.6', 'up:uphill:note4:0.65', 'stay:stay:stamp:0.45', 'first:first:tick:0.45');
    cut('c7_s4', S('c7_4')); E('c7_4', 'fish:fish:pop:0.4', 'nob:nobody:tick:0.4');
    cut('c7_s4b', Wt('c7_4', 'sixteen') - 0.2); E('c7_4', 'told:told:chime:0.5:1', 'tell:tell:pop:0.5', 'one:one:pop:0.45', 'song:song:harp:0.55');
    ev.c7_s5 = S('c7_5', 0.4); ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6);
    E('c7_5', 'like:like:pop:0.6', 'sub:subscribe:ding:0.6', 'ig:instagram:pop:0.55', 'tt:tiktok:pop:0.55', 'enjoy:enjoy:flow:0.5', 'hill:hill:harp:0.5');
    ev.c7_send = hit(L('c7_5').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
