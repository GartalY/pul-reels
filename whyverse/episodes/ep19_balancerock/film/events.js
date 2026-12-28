// EVENTS — every named visual hit and its sound, per chapter. Called by score.js (Node + browser).
// hit(t, kind, gain, pan) registers a sound effect at t and returns t, so the picture uses the same number.
(function () {
  const build = ({ L, Wt, next, ev, hit, CH, U, DURATION }) => {
    const S = (id, d = 0.22) => L(id).t - d;
    // E(line, 'name:word:kind:gain:n', …) -> ev[ch_name] at the n-th word starting with `word`
    const E = (id, ...list) => { const c = id.slice(0, 2); for (const s of list) { const [name, w, kind, g = 0.5, n = 0] = s.split(':'); const t = Wt(id, w, +n); if (c + '_' + name in ev) console.log('DUP', id, name); ev[c + '_' + name] = kind ? hit(t, kind, +g) : t; } };
    const cut = (name, t, kind = 'flutter', g = 0.3) => { ev[name] = t; if (kind) hit(t - 0.25, kind, g); };

    // ===== c0 cold open =====
    ev.c0_s1 = 0; hit(0.15, 'flow', 0.35); hit(0.5, 'shimmer', 0.3);
    E('c0_1', 'boulder:boulder:thud:0.4', 'tip:tip:tick:0.5', 'surv:survived:creak:0.45', 'strong:strongest:truck:0.7', 'eq:earthquake:slam:0.55');
    cut('c0_s2', S('c0_2')); E('c0_2', 'y49:nineteen:stamp:0.5', 'hg:haida:pop:0.45'); cut('c0_s2b', Wt('c0_2', 'the', 1) - 0.12); E('c0_2', 'shook:shook:truck:0.8', 'cows:cows:pop:0.4', 'knock:knocked:boing:0.5');
    cut('c0_s2c', Wt('c0_2', 'the', 3) - 0.1); E('c0_2', 'didnt:didnt:stamp:0.45');
    cut('c0_s3', S('c0_3')); E('c0_3', 'pull:pull:creak:0.5', 'bars:bars:clank:0.45', 'horses:horses:type:0.4', 'st1:stayed:stamp:0.5'); cut('c0_s3b', Wt('c0_3', 'in') - 0.1); E('c0_3', 'y12:twenty:stamp:0.45', 'eq2:earthquake:boom:0.45', 'st2:stayed:stamp:0.55:1');
    cut('c0_s4', S('c0_4')); E('c0_4', 'last:last:tick:0.4', 'storm:storm:wind:0.6', 'sea:sea:splash:0.6'); cut('c0_s4b', Wt('c0_4', 'on', 1) - 0.12, 'vanish', 0.35); E('c0_4', 'sunday:sunday:bell:0.35', 'lying:lying:thud:0.5');
    cut('c0_s5', S('c0_5')); E('c0_5', 'surv5:survive:tick:0.4', 'lose:lose:scratch:0.4'); cut('c0_s5b', Wt('c0_5', 'by') - 0.15); E('c0_5', 'p1:holding:note0:0.6', 'p2:desert:note2:0.6', 'p3:remember:note4:0.6');
    cut('c0_s6', S('c0_6', 0.3)); E('c0_6', 'rocks:rocks:type:0.4', 'fall:fall:chime:0.5');
    ev.title0 = L('c0_6').end + 0.3;
    ev.titleWords = ['IT SURVIVED', 'AN 8.1 EARTHQUAKE.', 'THEN A STORM CAME.'].map((w, i) => ({ w, t: hit(ev.title0 + 0.5 + i * 0.5, 'slam', i === 2 ? 1.0 : 0.65, -0.3 + i * 0.3) }));
    ev.sync_title = ev.titleWords[2].t; ev.titleBrand = hit(ev.titleWords[2].t + 1.2, 'chime', 0.6); ev.titleJ = hit(ev.titleBrand + 0.5, 'harp', 0.4);
    for (const c of ['c1', 'c2', 'c3', 'c4', 'c5', 'c6']) { ev[c + '_card'] = CH[c].t0; hit(CH[c].t0 - 0.3, 'wipe', 0.45); ev[c + '_stamp'] = hit(CH[c].t0 + 0.4, 'slam', 0.7); const h = L(c + '_1h'); ev[c + '_hook'] = h; hit(h.t - 0.05, 'fwip', 0.45); ev[c + '_cardOut'] = h.end + 0.3; hit(ev[c + '_cardOut'] - 0.25, 'flutter', 0.32); }
    E('c1_1h', 'h1:giants:thud:0.4', 'h2:witches:shimmer:0.35', 'h3:druids:bell:0.35', 'h:bigger:rise:0.45'); E('c2_1h', 'h:fall:creak:0.5', 'h2:wrong:scratch:0.4'); E('c3_1h', 'h:nevada:tick:0.5', 'h2:shouldnt:boing:0.35'); E('c4_1h', 'h:clock:tick:0.6', 'h2:space:meteor:0.45'); E('c5_1h', 'h:pushed:creak:0.45', 'h2:back:clank:0.45'); E('c6_1h', 'h:minute:tick:0.6', 'h2:never:splash:0.5');

    // ===== c1 the rock nobody put there =====
    ev.c1_s1 = ev.c1_cardOut; E('c1_2', 'ice:ice:ice:0.5', 'pick:picked:creak:0.45', 'km:twentysix:stamp:0.45'); cut('c1_s1b', Wt('c1_2', 'set') - 0.2); E('c1_2', 'set:set:thud:0.55', 'melt:melted:drain:0.4', 'thou:thousands:tick:0.45');
    cut('c1_s2', S('c1_3')); E('c1_3', 'drop:dropped:type:0.45', 'flat:flat:thud:0.45', 'boring:boring:scratch:0.35'); cut('c1_s2b', Wt('c1_3', 'we') - 0.15); E('c1_3', 'photo:photos:click:0.6', 'magic:magic:shimmer:0.45');
    cut('c1_s3', S('c1_4')); E('c1_4', 'fin:finland:pop:0.4', 'kum:kummakivi:stamp:0.45', 'seven:seven:pen:0.45', 'half:half:tick:0.55'); cut('c1_s3b', Wt('c1_4', 'thats') - 0.15); E('c1_4', 'truck:truck:horn:0.35', 'park:parked:thud:0.5', 'coffee:coffee:creak:0.5');
    cut('c1_s4', S('c1_5')); E('c1_5', 'noice:no:scratch:0.4', 'under:underground:drop:0.45', 'water:water:bubble:0.45', 'crack:cracks:crack:0.4', 'eats:eats:squish:0.35', 'round:round:pop:0.45'); cut('c1_s4b', Wt('c1_5', 'then') - 0.15); E('c1_5', 'wash:washes:pour:0.4', 'stand:standing:chime:0.5');
    cut('c1_s5', S('c1_6')); E('c1_6', 'nob:nobody:tick:0.4', 'why:why:stamp:0.5');

    // ===== c2 the secret inside the stone =====
    ev.c2_s1 = ev.c2_cardOut; E('c2_2', 'edges:edges:zip:0.4', 'one:one:tick:0.5', 'deep:deep:drop:0.4', 'cog:center:chime:0.55'); cut('c2_s1b', Wt('c2_2', 'as') - 0.15); E('c2_2', 'above:above:pen:0.45', 'touch:touch:tick:0.45', 'over:over:scratch:0.4', 'press:presses:thud:0.6');
    cut('c2_s2', S('c2_3')); E('c2_3', 'geo:geologist:pop:0.4', 'glue:gluing:squish:0.5');
    cut('c2_s3', S('c2_4')); E('c2_4', 'push:push:thud:0.45', 'tips:tips:creak:0.5', 'edge:edge:tick:0.45', 'back:back:whoosh:0.4'); ev.c2_does = Wt('c2_4', 'if', 1); E('c2_4', 'gone:gone:crash:0.55'); cut('c2_s3b', Wt('c2_4', 'so') - 0.15); E('c2_4', 'hard:hard:stamp:0.45', 'long:long:stretch:0.4');
    cut('c2_s4', S('c2_5')); E('c2_5', 'pencil:pencil:pop:0.45', 'drops:drops:drop:0.5'); cut('c2_s4b', Wt('c2_5', 'now') - 0.12); E('c2_5', 'broom:broom:pop:0.45', 'easier:easier:chime:0.4', 'tall:tall:rise:0.35'); cut('c2_s4c', Wt('c2_5', 'big') - 0.12); E('c2_5', 'big:big:thud:0.45', 'longp:long:stretch:0.4');
    cut('c2_s5', S('c2_6')); E('c2_6', 'bad:bad:scratch:0.4', 'y21:twenty:stamp:0.4', 'six:six:boom:0.5', 'four:four:tick:0.5', 'three:three:pop:0.4'); cut('c2_s5b', Wt('c2_6', 'the') - 0.12); E('c2_6', 'calc:calculations:type:0.45', 'should:should:scratch:0.4', 'all:all:tick:0.5', 'still:still:stamp:0.55');
    cut('c2_s6', S('c2_7')); E('c2_7', 'strong:strong:truck:0.6', 'dir:direction:whoosh:0.45', 'fin2:falling:creak:0.45', 'under2:underneath:thud:0.55');

    // ===== c3 the hillside that disagreed =====
    ev.c3_s1 = ev.c3_cardOut; E('c3_2', 'brune:brune:pop:0.45', 'inst:instruments:beep:0.35', 'sneeze:sneeze:spray:0.6'); cut('c3_s1b', Wt('c3_2', 'but') - 0.15); E('c3_2', 'num:numbers:type:0.4', 'viol:violently:truck:0.7', 'both:both:stamp:0.5');
    cut('c3_s2', S('c3_3')); E('c3_3', 'inst2:instruments:pen:0.4', 'cent:century:tick:0.5', 'worst:worst:boom:0.45', 'thous:thousand:stretch:0.4', 'nob:nobody:vanish:0.35');
    cut('c3_s3', S('c3_4')); E('c3_4', 'wall:wall:crash:0.45', 'here:here:tick:0.4', 'opp:opposite:flip:0.45', 'since:since:pop:0.4', 'nothing:nothing:stamp:0.45', 'inv:inverse:chime:0.45');
    cut('c3_s4', S('c3_5')); E('c3_5', 'hike:hiking:type:0.4', 'cal:california:pop:0.4', 'sev:several:rain:0.4', 'nosuch:no:boing:0.35');
    cut('c3_s5', S('c3_6')); E('c3_6', 'n36:thirtysix:stamp:0.45', 'km10:ten:pen:0.4', 'saf:san:crack:0.4', 'ty:ten:stamp:0.45:1'); cut('c3_s5b', Wt('c3_6', 'in') - 0.15); E('c3_6', 'n50:fifty:type:0.4', 'off:off:boom:0.5');
    cut('c3_s6', S('c3_7')); E('c3_7', 'close:close:tick:0.45', 'jump:jump:zip:0.55', 'less:less:shrink:0.35', 'missed:missed:chime:0.45'); cut('c3_s6b', Wt('c3_7', 'but') - 0.15); E('c3_7', 'how:how:pop:0.4', 'ty2:ten:tick:0.6');

    // ===== c4 the clock from outer space =====
    ev.c4_s1 = ev.c4_cardOut; E('c4_2', 'rain:rain:rain:0.4', 'hit:hit:zap:0.35', 'atoms:atoms:blip:0.5', 'ber:beryllium:chime:0.45'); cut('c4_s1b', Wt('c4_2', 'while') - 0.15); E('c4_2', 'bur:buried:thud:0.4', 'noth:nothing:tick:0.4', 'open:open:pop:0.45', 'pile:pile:rain:0.4');
    cut('c4_s2', S('c4_3')); E('c4_3', 'samp:sample:chop:0.45', 'count:count:type:0.45', 'age:age:ding:0.45'); cut('c4_s2b', Wt('c4_3', 'then') - 0.15); E('c4_3', 'copy:copy:blip:0.45', 'comp:computer:switch:0.4', 'shake:shake:truck:0.6', 'falls:falls:thud:0.55'); cut('c4_s2c', Wt('c4_3', 'now') - 0.15); E('c4_3', 'two:two:tick:0.4', 'howl:how:note1:0.6', 'howh:how:note4:0.6:1');
    cut('c4_s3', S('c4_4')); E('c4_4', 'la:los:pop:0.4', 'five:five:type:0.4', 'km15:fifteen:pen:0.4'); cut('c4_s3b', Wt('c4_4', 'they') - 0.15); E('c4_4', 'worst:worst:rise:0.35', 'n65:sixtyfive:stamp:0.6');
    cut('c4_s4', S('c4_5')); E('c4_5', 'relax:relax:record:0.4', 'early:early:stamp:0.55'); cut('c4_s4b', Wt('c4_5', 'and', 0) - 0.15); E('c4_5', 'big:big:boom:0.45', 'knock:knock:knock:0.8');
    cut('c4_s5', S('c4_6')); E('c4_6', 'touch:touches:stamp:0.45', 'people:people:creak:0.45');

    // ===== c5 the men who pushed =====
    ev.c5_s1 = ev.c5_cardOut; E('c5_2', 'logan:logan:stamp:0.45', 'eighty:eighty:tick:0.45', 'hand:hand:creak:0.45'); cut('c5_s1b', Wt('c5_2', 'legend') - 0.15); E('c5_2', 'never:ever:stamp:0.4', 'gold:goldsmith:pop:0.45', 'find:find:ding:0.4');
    cut('c5_s2', S('c5_3')); E('c5_3', 'nine:nine:type:0.4', 'three:three:clank:0.45', 'didnt:didnt:scratch:0.4', 'rock:rocked:creak:0.5', 'hard1:harder:creak:0.55', 'hard2:harder:creak:0.6:1', 'slid:slid:crash:0.6'); cut('c5_s2b', Wt('c5_3', 'the', 2) - 0.15); E('c5_3', 'fur:furious:horn:0.4');
    cut('c5_s3', S('c5_4')); E('c5_4', 'nov:november:stamp:0.4', 'equip:equipment:clank:0.45', 'sixty:sixty:tick:0.45', 'thou:thousands:type:0.4', 'up:up:rise:0.5'); cut('c5_s3b', Wt('c5_4', 'you') - 0.15); E('c5_4', 'move:move:creak:0.45');
    cut('c5_s4', S('c5_5')); E('c5_5', 'tan:tandil:stamp:0.45', 'n300:three:tick:0.45', 'slow:slowly:creak:0.35', 'bot:bottles:pop:0.45', 'crush:crushed:glass:0.6'); cut('c5_s4b', Wt('c5_5', 'on') - 0.15); E('c5_5', 'feb:twentyninth:stamp:0.45', 'fell:fell:drop:0.5', 'broke:broke:crash:0.6', 'why:why:tick:0.4');
    cut('c5_s5', S('c5_6')); E('c5_6', 'copy:copy:pop:0.4', 'fixed:fixed:clank:0.55', 'never2:never:tick:0.4'); cut('c5_s5b', Wt('c5_6', 'you') - 0.15); E('c5_6', 'reb:rebuild:clank:0.4', 'bal:balance:harp:0.4'); cut('c5_s5c', Wt('c5_6', 'so') - 0.12); E('c5_6', 'beach:beach:flow:0.45');

    // ===== c6 the push that never stops =====
    ev.c6_s1 = ev.c6_cardOut; E('c6_2', 'wind:wind:wind:0.6', 'n131:one:rise:0.4', 'nkm:kilometers:stamp:0.5'); cut('c6_s1b', Wt('c6_2', 'the', 2) - 0.15); E('c6_2', 'seven:seven:tick:0.5', 'rose:rose:rise:0.45', 'onem:one:stamp:0.5:1');
    cut('c6_s2', S('c6_3')); E('c6_3', 'det:detective:pop:0.45', 'three:three:type:0.4'); cut('c6_s2b', Wt('c6_3', 'the') - 0.12); E('c6_3', 'lifts:lifts:bubble:0.5', 'third:third:stamp:0.5', 'weak:weaker:shrink:0.35');
    cut('c6_s3', S('c6_4')); E('c6_4', 'leans:leans:flow:0.6', 'secs:seconds:tick:0.6', 'long:long:stretch:0.4', 'take:take:creak:0.55');
    cut('c6_s4', S('c6_5')); E('c6_5', 'ire:ireland:pop:0.4', 'moved:moved:creak:0.55', 'n620:six:stamp:0.55');
    cut('c6_s5', S('c6_6')); E('c6_6', 'pat:patience:tick:0.5', 'y16:twenty:stamp:0.4', 'wear:wearing:scribble:0.4', 'fall:fall:thud:0.45', 'when:when:pop:0.4');
    cut('c6_s6', S('c6_7')); E('c6_7', 'night:night:splash:0.55', 'fin:finished:creak:0.55', 'sea:sea:flow:0.5', 'vlong:very:tick:0.5');

    // ===== c7 payoff + end =====
    ev.c7_s1 = CH.c7.t0; hit(CH.c7.t0 - 0.3, 'wipe', 0.4); E('c7_1', 'eq:earthquake:truck:0.5', 'storm:storm:splash:0.4'); cut('c7_s1b', Wt('c7_1', 'the') - 0.12); E('c7_1', 'hard:hard:thud:0.6', 'go:go:vanish:0.4', 'pushed:pushed:flow:0.6:1', 'never:never:stamp:0.45');
    cut('c7_s2', S('c7_2')); E('c7_2', 'every:every:note0:0.55', 'stand:standing:note2:0.55', 'rec:record:harp:0.45', 'werent:werent:note4:0.55');
    cut('c7_s3', S('c7_3')); E('c7_3', 'nob:nobody:tick:0.35', 'dec:decide:chime:0.35', 'last:lasts:bell:0.35');
    cut('c7_s4', S('c7_4')); E('c7_4', 'ice:ice:ice:0.45', 'sea:sea:splash:0.5'); cut('c7_s4b', Wt('c7_4', 'in') - 0.15); E('c7_4', 'magic:magic:shimmer:0.5', 'lucky:lucky:chime:0.45'); cut('c7_s4c', Wt('c7_4', 'so') - 0.15); E('c7_4', 'hello:hello:pop:0.5', 'dont:dont:stamp:0.55');
    ev.c7_s5 = S('c7_5', 0.4); ev.sync_logo = ev.c7_s5 + 0.3; hit(ev.sync_logo, 'chime', 0.6); E('c7_5', 'like:like:pop:0.6', 'sub:subscribe:ding:0.6', 'ig:instagram:pop:0.55', 'tt:tiktok:pop:0.55', 'bal:balance:harp:0.5');
    ev.c7_send = hit(L('c7_5').end + 0.4, 'fwip', 0.45);
  };
  if (typeof module !== 'undefined') module.exports = build; else globalThis.EVENTS = build;
})();
