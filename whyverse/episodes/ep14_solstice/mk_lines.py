import json, re
S = """
c0|c0_1|This year, on the twelfth of December, the Sun set over London at three fifty-one in the afternoon. The earliest sunset of the entire year.
c0|c0_2|But wait. The shortest day of the year isn't until the twenty-first. And the darkest morning? That doesn't come until the very end of December.
c0|c0_3|The darkest evening, the shortest day and the darkest morning, all on different dates. If the Sun just slides down into winter and climbs back out, how is that even possible?
c0|c0_4|By the end of this video, you'll know why winter happens at all, why people built a stone machine to catch one sunrise, and why your clock and the Sun quietly disagree every December.
c0|c0_5|So, why isn't the shortest day the darkest evening?
c1|c1_1|Chapter one. The wrong answer.
c1|c1_1h|Ask people why it's cold in winter, and many will say: because Earth is farther from the Sun. It's the opposite.
c1|c1_2|Earth's path around the Sun isn't a perfect circle. It's a slightly stretched loop. And we are closest to the Sun in early January. This time, it happens on the third of January, at about one hundred and forty-seven million kilometres.
c1|c1_3|In July, at the far end of the loop, we're about five million kilometres farther away. So in January, the whole planet gets about seven percent more sunlight than in July. In the middle of northern winter.
c1|c1_4|And here's the clincher. Right now, while London shivers, Sydney is in summer. Same planet, same distance from the Sun, opposite seasons.
c1|c1_5|So distance can't be the reason. Something else decides who gets summer. And it has been leaning on us the whole time.
c2|c2_1|Chapter two. The lean.
c2|c2_1h|Our planet doesn't spin upright. It's tipped over, and it never straightens up.
c2|c2_2|Earth's axis leans about twenty-three and a half degrees. And it keeps pointing the same way in space, all year long, towards the North Star.
c2|c2_3|So in June, the northern half leans towards the Sun. In December, it leans away. The Sun stays low in the sky, and its light arrives at a slant.
c2|c2_4|Shine a torch straight down, and you get a small, bright spot. Tilt it, and the same light spreads over a bigger, dimmer patch. That's winter sunlight: the same energy, spread thin.
c2|c2_5|And the days get short. On the solstice, London gets less than eight hours of daylight. In Tromso, in northern Norway, the Sun doesn't rise at all, from late November to the middle of January.
c2|c2_6|Weaker light, for fewer hours. That's winter. And once a year, the lean reaches its limit.
c3|c3_1|Chapter three. The day the Sun stands still.
c3|c3_1h|Five thousand years ago, people built a stone machine, just to catch one sunrise.
c3|c3_2|Watch where the Sun rises, morning after morning. In autumn, its rising point slides south along the horizon. Then, near the solstice, it slows, stops, and turns back.
c3|c3_3|That's what solstice means. It comes from Latin: sol, the Sun, and sistere, to stand still.
c3|c3_4|In Ireland, around thirty-two hundred B C, farmers built Newgrange: a great mound, older than Stonehenge, and older than the pyramids of Giza. Above its door, they left a small stone window, a roof-box.
c3|c3_5|For a few mornings around the winter solstice, the rising Sun shines through that window, along a nineteen-metre passage, and lights up the chamber at its heart. For about seventeen minutes.
c3|c3_6|At Stonehenge, the great stones were set to frame the midwinter sunset. People watched this day very closely. This year, the solstice comes on the twenty-first of December, at ten to nine in the evening, London time.
c3|c3_7|So if the solstice is the shortest day, why did the darkest evening come nine days early?
c4|c4_1|Chapter four. The sliding noon.
c4|c4_1h|Here's something your clock never tells you. Noon isn't at noon.
c4|c4_2|Solar noon is the moment the Sun stands highest in the sky, exactly halfway between sunrise and sunset. In London, on the first of December, it came at eleven forty-nine.
c4|c4_3|By the end of December, it comes at three minutes past twelve. Around the solstice, solar noon slides about half a minute later, every single day.
c4|c4_4|Now picture daylight as a bar, centred on solar noon. Through December, the bar gets shorter. But the whole bar is also sliding to the right.
c4|c4_5|Early in the month, the shrinking wins, and sunsets keep getting earlier. But near the solstice, the shrinking slows almost to nothing. The slide doesn't. So from about the twelfth, the sunset end starts moving later.
c4|c4_6|And the sunrise end? Shrinking and sliding push it the same way: later. So in London, mornings keep getting darker until the end of December, more than a week after the shortest day.
c4|c4_7|Which leaves the real question. Why would noon slide at all?
c5|c5_1|Chapter five. The extra thirty seconds.
c5|c5_1h|Myth: a day is exactly twenty-four hours. Your clock's day is. The Sun's day isn't.
c5|c5_2|Earth turns once on its axis in about twenty-three hours and fifty-six minutes. But while it turns, it also moves along its orbit. So it has to turn a little more, about four extra minutes, to bring the Sun back to the same spot.
c5|c5_3|Those four minutes are only an average. In early January, Earth is closest to the Sun and moving fastest along its orbit. So it has to turn a little extra to catch up.
c5|c5_4|And near the solstice, the tilt adds a stretch of its own. The Sun's slow drift across our sky runs straight along the direction Earth spins, instead of slanting across it. So, again, Earth has to turn a little extra.
c5|c5_5|Put both together, and in late December each solar day lasts about thirty seconds longer than twenty-four hours. Our clocks don't care. They tick exactly twenty-four hours. So every day, the Sun falls about half a minute behind the clock.
c5|c5_6|That's the slide. And it's not just London. Closer to the equator, the earliest sunset comes even sooner, back in November.
c5|c5_7|So the lean gives us seasons, and the lean plus our stretched orbit shuffle the calendar. But what if the lean were different?
c6|c6_1|Chapter six. Other worlds, other winters.
c6|c6_1h|On one planet, a winter can last twenty-one years.
c6|c6_2|Uranus is tipped over by almost ninety-eight degrees. It rolls around the Sun on its side. And one Uranus year takes eighty-four Earth years.
c6|c6_3|For nearly a quarter of that year, the Sun shines almost straight down on one pole, while the other half of the planet sits in a dark winter that lasts twenty-one years. Scientists think a giant collision, long ago, may have knocked it over.
c6|c6_4|Even our own lean isn't fixed. Over about forty-one thousand years, Earth's tilt rocks between twenty-two point one and twenty-four point five degrees. Right now, it's slowly shrinking.
c6|c6_5|Those slow rocks change how sharp our seasons are, and they help pace the coming and going of the ice ages. Tiny angles. Enormous consequences.
c7|c7_1|So, why isn't the shortest day the darkest evening?
c7|c7_2|Winter isn't about distance. We're closest to the Sun in January. It's about the lean: twenty-three and a half degrees that make sunlight slant and days shrink.
c7|c7_3|And the calendar shuffle is the lean and our stretched orbit, working together. They make each December solar day about thirty seconds longer than our clocks. Noon slides later, and it drags the sunset with it.
c7|c7_4|So here's the good news. In London, the darkest evening of this winter has already passed, on the twelfth of December. Since then, every sunset comes a little later. The light starts coming back, before the shortest day even arrives.
c7|c7_5|If you learned something today, give this video a like and subscribe to Whyverse. And for shorter stories, find us on Instagram and TikTok.
"""
SAY = [(r'\bsistere\b', 'sisteray'), (r'\bB C\b', 'B.C.'), (r'\bTromso\b', 'Trom-so')]
L = [l.split('|', 2) for l in S.strip().splitlines()]
json.dump(L, open('lines.json', 'w'), indent=0)
def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
json.dump([[c, i, say(t)] for c, i, t in L], open('lines_say.json', 'w'), indent=0)
print(len(L), 'lines', sum(len(x[2].split()) for x in L), 'words')
