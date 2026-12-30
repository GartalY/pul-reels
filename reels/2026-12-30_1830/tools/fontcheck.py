from fontTools.ttLib import TTFont
for f in ['fonts/display.otf','fonts/ui.otf']:
    c=TTFont(f).getBestCmap(); print(f,[x for x in '≈°əğıöüşçƏĞİIÖÜŞÇ—+@' if ord(x) not in c])
