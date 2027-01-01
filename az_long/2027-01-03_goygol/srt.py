# Azerbaijani subtitles at the voice's own times: one clause per caption, max 2 lines
import json,re
T=json.load(open('data/timeline.json')); N={'Min yüz otuz doqquzuncu ilin':'1139-cu ilin','doqquz bal':'9 bal','üç min metrdən':'3000 metrdən','iki min səkkiz yüz metrdir':'2800 metrdir','min beş yüz əlli altı metr':'1556 metr','doxsan altı metrdir':'96 metrdir','səkkiz-on metr':'8–10 metr','min doqquz yüz metr':'1900 metr','İki min iyirmi beşinci ilin':'2025-ci ilin','on santimetrə':'10 santimetrə','səkkiz yüz ildən':'800 ildən','Min doqquz yüz iyirmi beşinci ildə':'1925-ci ildə'}
W=T['words']; cues=[]; cur=[]
def flush():
    global cur
    if cur: cues.append([cur[0][2],cur[-1][3],' '.join(w[1] for w in cur)]); cur=[]
for i,w in enumerate(W):
    cur.append(w); s=' '.join(x[1] for x in cur); nx=W[i+1] if i+1<len(W) else None
    if w[1][-1] in '.?!': flush()
    elif (w[1][-1]==',' and len(s)>34) or (nx and nx[1] in('və','amma','sonra','çünki') and len(s)>46): flush()
out=''
def fmt(t): h=int(t//3600);m=int(t%3600//60);s=t%60; return f'{h:02d}:{m:02d}:{int(s):02d},{int(round((s%1)*1000))%1000:03d}'
def wrap(s):
    if len(s)<=42: return s
    w=s.split(); b=min(range(1,len(w)),key=lambda k:abs(len(' '.join(w[:k]))-len(' '.join(w[k:])))+(8 if w[k-1] in('bir','ən','çox') else 0)); return ' '.join(w[:b])+'\n'+' '.join(w[b:])
for i,(a,b,s) in enumerate(cues):
    for k,v in N.items(): s=s.replace(k,v)
    e=cues[i+1][0]-.04 if i+1<len(cues) else b+1; e=min(e,b+.9); out+=f'{i+1}\n{fmt(a)} --> {fmt(e)}\n{wrap(s)}\n\n'
open('goygol_az.srt','w').write(out); print(len(cues),max(len(l) for l in out.split('\n'))); print(out[:900])
