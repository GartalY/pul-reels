import json, re
S = """
c0|c0_1|The sun has just come up over Alexandria, and the sea is gone.
c0|c0_2|It's the twenty-first of July, in the year three sixty-five. The harbor is mud. Ships lie on their sides. Where there was deep water, people can see mountains and valleys. So they walk out, and pick up fish with their bare hands.
c0|c0_3|Then the water comes back. When it's over, there are ships on the roofs of houses. And for more than two hundred years, the city will remember this as the day of horror.
c0|c0_4|Now jump sixteen centuries. Same sea. Sunbeds, ice cream, sailboats. And a warning from UNESCO: within the next thirty to fifty years, the chance of another tsunami here, at least one meter high, is close to one hundred percent.
c0|c0_5|By the end of this video, you'll know why such a calm sea can do this, why one meter is enough, how a wave can come without an earthquake, and how a song saved almost an entire island.
c0|c0_6|So, why is a Mediterranean tsunami called inevitable?
c1|c1_1|Chapter one. The wave you can't see.
c1|c1_1h|If you were in a boat, right on top of a tsunami, you would probably never know.
c1|c1_2|Most of us picture this: a blue claw, with fingers of white foam. Hokusai's Great Wave. But that is probably not a tsunami at all. It looks more like a rogue wave, far out at sea.
c1|c1_3|A normal wave is just wind, dragging on the skin of the water. A tsunami begins when the sea floor itself jumps, and lifts the whole sea above it, from bottom to top.
c1|c1_4|Out in deep water, that bump is usually less than one meter high. But it can be hundreds of kilometers long. And it travels as fast as a passenger jet.
c1|c1_5|Then it reaches the coast. The front hits shallow water, and brakes to about forty kilometers an hour. The back is still racing. So the water piles up. And it doesn't curl over and slide away. It just keeps coming, for minutes.
c1|c1_6|That's why one meter is not a small number. Fifteen centimeters of fast water can knock an adult over. Sixty centimeters can carry away a car.
c1|c1_7|So, a tsunami needs a sea floor that jumps. And under the Mediterranean, something has been pushing for a very long time.
c2|c2_1|Chapter two. The sea that is closing.
c2|c2_1h|The Mediterranean is shrinking. And one Greek island has kept the receipt.
c2|c2_2|Africa moves toward Europe, by about five millimeters a year. But south of Crete, the sea floor dives under the island much faster: about thirty-five millimeters a year. Roughly the speed your fingernails grow.
c2|c2_3|The trouble is, rock doesn't slide politely. It gets stuck. The edge bends, for centuries. And then, in a minute or two, it snaps back.
c2|c2_4|You can still visit one of those snaps. In western Crete, boats once tied up in an ancient harbor called Phalasarna. Today, it stands more than six meters above the sea, on dry land.
c2|c2_5|In the cliffs nearby, a pale line marks the old shore, in places nine meters up. Many scientists connect that jump to the morning in Alexandria. A newer study says it took several earthquakes, not one. But both agree on the danger.
c2|c2_6|And in thirteen oh three, another great earthquake near Crete sent the sea into Alexandria again. One team estimated that a giant like that returns, somewhere along this arc, about every eight hundred years.
c2|c2_7|But that's an average, not an appointment. And here's the twist: UNESCO's warning doesn't even need a giant.
c3|c3_1|Chapter three. The tsunamis we forgot.
c3|c3_1h|The last deadly tsunami in the Mediterranean is not ancient history. It happened in twenty twenty.
c3|c3_2|Start in nineteen oh eight. Three days after Christmas, twenty past five in the morning. The ground under the strait of Messina shakes for thirty-seven seconds. Survivors run to the one place where nothing can fall on them. The seafront.
c3|c3_3|About ten minutes later, the sea arrives. In some places, up to twelve meters high. The earthquake and the wave together kill at least seventy-five thousand people.
c3|c3_4|Nineteen fifty-six, the Greek island of Amorgos. Water climbs twenty meters up the rocks. Two shepherds see it, and live to describe it.
c3|c3_5|Two thousand and three. An earthquake hits Algeria. About fifty minutes later, on the Spanish islands, harbors drain and fill like bathtubs, and boats pile up on top of each other.
c3|c3_6|And twenty twenty. An earthquake near the island of Samos pushes the sea into a Turkish harbor town. One woman loses her life.
c3|c3_7|Put them on one map, and that number stops sounding crazy. Only the Pacific has more recorded tsunamis. So, close to one hundred percent doesn't mean a monster on every beach. It means one meter or more, somewhere, probably in your lifetime.
c3|c3_8|At least an earthquake shakes you first. But what about a wave that gives you no shake at all?
c4|c4_1|Chapter four. The wave without an earthquake.
c4|c4_1h|On an October day in nineteen seventy-nine, the sea rushed onto the French Riviera. And the ground had never shaken.
c4|c4_2|Next to the airport in Nice, workers are building a new harbor, on land taken from the sea. Suddenly, a huge piece of that land slides away.
c4|c4_3|It races down a steep slope under the water, and the sea follows. Soon, waves about three meters high hit the coast, all the way to Antibes. Between the slide and the waves, at least eight people die.
c4|c4_4|Scientists still argue about what moved first: the building site, or the sea floor below it. But the lesson is clear. A tsunami only needs something big, moving fast, in the water.
c4|c4_5|It can be a landslide. It can be a volcano. In two thousand and two, a piece of Stromboli slid into the sea, and the waves climbed about ten meters up the shore.
c4|c4_6|And that's the weak spot of every alarm. Our instruments are very good at hearing earthquakes. A quiet landslide is much harder to catch.
c4|c4_7|So how much time do you really have?
c5|c5_1|Chapter five. The ten-minute sea.
c5|c5_1h|Across the Pacific, a warning can come hours before the wave. Here, you might get ten minutes.
c5|c5_2|The Mediterranean is small, and its faults are close to the beach. A wave born near the French Riviera could land in under ten minutes. One from North Africa, in under ninety.
c5|c5_3|For a long time, nobody was even watching. Then, on the twenty-sixth of December, two thousand and four, a tsunami crossed the Indian Ocean, and killed around two hundred and thirty thousand people. Most of them never got a warning.
c5|c5_4|So the countries around this sea built one. Today, five centers listen day and night: in France, Italy, Greece, Turkey and Portugal. When the sea floor jumps, they work out who is in danger, and send the alarm.
c5|c5_5|But look at these two clocks. The French alarm goes out in less than fifteen minutes. The wave might need less than ten. Sometimes, the sea simply wins the race.
c5|c5_6|That's why towns are practicing. On the French Riviera, about eight hundred signs now show people the way out. Because the fastest alarm isn't a siren. It's a person who knows what they're looking at.
c5|c5_7|And we know that works. Because of one small island, and one ten-year-old girl.
c6|c6_1|Chapter six. The song that saved an island.
c6|c6_1h|Seventy-eight thousand people. One of the biggest tsunamis ever recorded. And on this island, officials counted seven deaths.
c6|c6_2|The island is Simeulue, in Indonesia, right next to where the two thousand and four earthquake began. In one village, people had about eight minutes. No siren. No message. And nobody waited for one.
c6|c6_3|Because they had a word. Smong. The ocean coming onto the land. In nineteen oh seven, a tsunami had killed a huge part of the island. So the survivors put the lesson into stories, and into lullabies.
c6|c6_4|If the ground shakes hard, and the sea pulls back, don't go down for the fish. Run to the hills. For ninety-seven years, grandmothers sang it to children who had never seen a smong. And that morning, the whole village ran.
c6|c6_5|The same day, on a beach in Thailand, a British girl on holiday saw the water froth, and creep higher and higher. Tilly Smith was ten. Two weeks earlier, she had learned about this in a geography lesson. She warned her parents, the beach was cleared, and about a hundred people lived.
c6|c6_6|And one more myth to drop: the sea doesn't always pull back first. Sometimes the first sign is the water rising. Sometimes, it's a roar.
c7|c7_1|So, why is a Mediterranean tsunami called inevitable? Because the sea floor here is still moving. And because it has done this again, and again, and again.
c7|c7_2|But look at what's really inevitable. The wave. Not the disaster.
c7|c7_3|Here's the whole lesson, short enough for a lullaby. If the ground shakes hard, or shakes for long. If the sea suddenly drops, or rises. If it roars. Go uphill, right away. And stay there, because the first wave may not be the biggest.
c7|c7_4|The people of Alexandria walked out to the fish, because nobody had told them. Sixteen centuries later, somebody just told you. So tell one more person. That's how a song begins.
c7|c7_5|If this stays with you, like the video, and subscribe to Whyverse. You'll find our shorter stories on Instagram and TikTok. And next to the sea, enjoy it. Just know where the hill is.
"""
L = [l.split('|', 2) for l in S.strip().splitlines()]
json.dump(L, open('lines.json', 'w'), indent=0)
print(len(L), 'lines', sum(len(x[2].split()) for x in L), 'words')
