import json
t=open('film.tpl.js').read()
imgs={k:f"assets/{k}.jpg" for k in ['hook','duo','quba','loom','loom2','face','silk','ajd','wh','trump','museum','end']}
t=t.replace('__TIMING__',open('timing.json').read()).replace('__CROPS__',open('tools/crops.json').read()).replace('__IMAGES__',json.dumps(imgs))
open('film.js','w').write(t)
tm=json.load(open('timing.json'));j=json.load(open('film.json'));j.update(title='Trampın xalçası: 826 851 ilmə',duration=tm['dur'],poster=0.3);json.dump(j,open('film.json','w'),ensure_ascii=False)
b=json.load(open('beats.json'));n=int(tm['dur']/0.5)+1;b['beats']=[i*0.5 for i in range(n)];json.dump(b,open('beats.json','w'))
