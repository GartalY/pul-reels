import json,subprocess,glob,os
G=['CR2NUrkMtuYxDw5aJDnw','W7ocCHAXfuTVvKx1Ynip','Fo0kDISxnTlQwVHx7iGx','9Gb5LfTF8uiGlE87gSb1','jT7bz8bg5rGr6FdyMAV6']
found={}
def walk(o):
    if isinstance(o,str):
        if '"words"' in o and o.lstrip().startswith('{'):
            try: walk(json.loads(o))
            except Exception: pass
    elif isinstance(o,dict):
        if o.get('generation_id') in G and 'words' in o: found[o['generation_id']]=o
        for v in o.values(): walk(v)
    elif isinstance(o,list):
        for v in o: walk(v)
for l in open(max(glob.glob('/root/.claude/projects/-home-claude-pul-reels/*.jsonl'),key=os.path.getmtime)): 
    if any(g in l for g in G): walk(json.loads(l))
out=[]
for i,g in enumerate(G,1):
    o=found[g]; raw=f'/home/claude/pul-reels/reels/arif/2027-01-03_long_ch{i}_raw.mp3'
    if not os.path.exists(raw): subprocess.run(['curl','-sS','-f','-o',raw,o['master_url']],check=True)
    out.append([[w['text'],w['start'],w['end']] for w in o['words'] if w['type']=='word']); print(i,len(out[-1]),os.path.getsize(raw))
json.dump(out,open('data/words_raw.json','w'),ensure_ascii=False)
