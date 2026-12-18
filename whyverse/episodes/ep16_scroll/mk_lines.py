import json, re
S = """
c0|c0_1|It's one in the morning. You promised yourself: one more video. Then one more. Then one more. And suddenly, it's two.
c0|c0_2|Here's the strange part. Half of those videos, you didn't even enjoy. You weren't really having fun. And you still couldn't stop.
c0|c0_3|This week, that feeling made history. On December seventeenth, the European Union fined TikTok one point nine one billion euros. Not for a data leak. For its design.
c0|c0_4|And this isn't only about one app. The same tricks live in almost every feed on your phone. Maybe even the one you're watching right now.
c0|c0_5|By the end of this video, you'll know why a page with no bottom is so hard to leave, what a hungry pigeon has to do with your thumb, why the pleasure chemical isn't about pleasure at all, and how to put the ending back.
c0|c0_6|So, why can't you stop scrolling?
c1|c1_1|Chapter one. The page with no bottom.
c1|c1_1h|Every book you've ever read had a last page. Your feed was built without one.
c1|c1_2|For most of history, the things we read and watched came with an ending. A chapter closed. A newspaper ran out of pages. A TV show rolled its credits.
c1|c1_3|Psychologists call these stopping cues. Tiny moments where your brain gets to ask: do I want more? And quite often, the answer is no.
c1|c1_4|Then, around two thousand six, came infinite scroll. Reach the bottom, and more simply appears. A Microsoft search team filed a patent for it that year, and a designer named Aza Raskin is often credited with it too.
c1|c1_5|Raskin wanted to save you a click. Today he says he was blind to how it would be used. His rough guess? Half a million human lifetimes spent scrolling, every single month.
c1|c1_6|Then came pull to refresh, popularised by app developer Loren Brichter. Years later, he told a reporter, quote: pull to refresh is addictive.
c1|c1_7|So the ending was gone. But a missing ending only explains why nothing stops you. It doesn't explain why you want the next video so badly. For that, we need a pigeon.
c2|c2_1|Chapter two. The pigeon and the maybe.
c2|c2_1h|In the nineteen fifties, scientists found the best way to keep an animal pecking a button. Your feed runs on the same idea.
c2|c2_2|The psychologists B. F. Skinner and Charles Ferster put pigeons in a box with a little key. Peck the key, and sometimes, a bit of food drops out.
c2|c2_3|When food came on a fixed count, say, every tenth peck, the birds worked, ate, and then took a little break.
c2|c2_4|But when the reward came after an unpredictable number of pecks, sometimes three, sometimes thirty, the pigeons pecked fast and steadily. And they kept going long after the food had stopped coming.
c2|c2_5|Psychologists call it a variable reward. Now look at your feed. Swipe: boring. Swipe: boring. Swipe: the funniest thing you've seen all week. You never know which swipe pays off. So every swipe might.
c2|c2_6|The European Commission says users can watch more than five hundred videos in a day. That's five hundred little maybes. But why does a maybe feel so powerful? For that, we have to look inside the brain, and bust a myth.
c3|c3_1|Chapter three. The wanting chemical.
c3|c3_1h|You've probably heard that dopamine is the brain's pleasure chemical. That's not quite right.
c3|c3_2|In the nineteen eighties and nineties, the neuroscientist Wolfram Schultz listened in on dopamine cells in monkeys. When a surprise drop of juice arrived, the cells fired. A burst.
c3|c3_3|Then the monkeys learned that a light came on just before the juice. Now the cells fired at the light, and barely at the juice itself. The burst had moved to the promise.
c3|c3_4|And if the light came on, but no juice followed? The cells went quiet, for a moment, below normal. Dopamine wasn't tracking pleasure. It was tracking surprise. Was that better, or worse, than I expected?
c3|c3_5|Then the psychologist Kent Berridge found the other half. Mice with extra dopamine worked harder to reach something sweet, but they didn't seem to enjoy the taste any more than other mice. More wanting. Not more liking.
c3|c3_6|That's the strange feeling from one in the morning, explained. Your brain can want the next video, without liking this one. The wanting runs on surprises. And a feed is a surprise machine.
c3|c3_7|So, is all this scrolling wrecking our attention? You've probably heard we now lose focus faster than a goldfish.
c4|c4_1|Chapter four. In defence of the goldfish.
c4|c4_1h|Humans have an eight-second attention span, shorter than a goldfish. You've heard it everywhere. Neither half is true.
c4|c4_2|The claim went viral in twenty fifteen, attached to a report by Microsoft Canada. But the numbers came from a website called Statistic Brain, and nobody has found a study behind them.
c4|c4_3|The report itself even said: think digital is killing attention spans? Think again.
c4|c4_4|And the goldfish? In experiments at the University of Plymouth, goldfish learned to push a lever for food, and even learned the one hour of the day when it worked. Goldfish can remember things for months.
c4|c4_5|And so can you. People still finish long books, binge whole seasons, and sit through three-hour films. Your attention isn't broken. It's being competed for, by apps that are designed to win.
c4|c4_6|Which is exactly why, this week, regulators decided to step in.
c5|c5_1|Chapter five. Fined for a design.
c5|c5_1h|Big fines usually punish lying, cheating, or hiding something. This one is about the shape of an app.
c5|c5_2|Under a law called the Digital Services Act, Europe's biggest platforms must check how their design could harm users, and then fix it.
c5|c5_3|TikTok has about a hundred and eighty-nine million users in the EU. The Commission says fifteen percent of minors on the app spend more than four hours a day there, and that twenty-nine percent of teens, thirteen to seventeen, spend far more time than they intended, often late at night.
c5|c5_4|So, the fine. One point nine one billion euros, the biggest ever under this law. That's more than double all of its earlier fines put together.
c5|c5_5|By the end of May, twenty twenty-seven, TikTok has to present a plan: real screen-time breaks, limits on night-time use for minors, and changes to features like infinite scroll.
c5|c5_6|TikTok strongly disagrees. It says it acted in good faith, and it will challenge the decision in the EU courts. So the final word could take years.
c5|c5_7|But you don't have to wait for a court to put the ending back.
c6|c6_1|Chapter six. Putting the ending back.
c6|c6_1h|If the problem is a page with no bottom, the fix is surprisingly simple. Build your own.
c6|c6_2|In twenty eighteen, psychologist Melissa Hunt and her team at the University of Pennsylvania asked a hundred and forty-three students to cap three social apps at ten minutes each. About thirty minutes a day, for three weeks.
c6|c6_3|Compared with students who scrolled as usual, the limited group reported less loneliness, and fewer symptoms of depression. It was one small study, but it points in a clear direction.
c6|c6_4|So bring the stopping cues back. A timer that ends the session. Autoplay switched off. A number you choose before you start, say, five videos. A phone that sleeps outside the bedroom.
c6|c6_5|None of this is about being weak or strong. It just gives your brain back the moment it used to get for free. The last page. The end credits. The little question: do I want more?
c7|c7_1|So, why can't you stop scrolling? Three reasons, stacked on top of each other.
c7|c7_2|One. The page has no bottom, so nothing ever asks you to stop. Two. Every swipe is a maybe, and a maybe is the hardest thing for a brain to walk away from. Three. Dopamine drives wanting, not liking, so you can keep going long after the fun is gone.
c7|c7_3|It isn't a broken attention span, and it isn't a lack of willpower. It's a clever design, meeting a very old brain. And now, you know where the ending is hiding.
c7|c7_4|If this video was worth stopping for, give it a like and subscribe to Whyverse. And for shorter stories, find us on Instagram and TikTok.
"""
SAY = [(r'\bRaskin\b', 'Ras-kin'), (r'\bBrichter\b', 'Brick-ter'), (r'\bFerster\b', 'Fur-ster'), (r'\bB\. F\. Skinner\b', 'B.F. Skinner'),
       (r'\bBerridge\b', 'Berr-idge'), (r'\bTikTok\b', 'Tik Tok'), (r'\bEU\b', 'E.U.'), (r'\bpopularised\b', 'popularized'), (r'\bdefence\b', 'defense')]
L = [l.split('|', 2) for l in S.strip().splitlines()]
json.dump(L, open('lines.json', 'w'), indent=0)
def say(t):
    for a, b in SAY: t = re.sub(a, b, t)
    return t
json.dump([[c, i, say(t)] for c, i, t in L], open('lines_say.json', 'w'), indent=0)
print(len(L), 'lines', sum(len(x[2].split()) for x in L), 'words')
