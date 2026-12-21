import json
T=json.load(open('vo_timing.json'))
KEY={'Eleven','No','winner.','first','1961,','UN','leader.','Guterres','31st.','Catherine','Pollard,','caretaker.','U','Thant,','ten','years.','Like','follow','Whyverse'}
out=[{'id':L['id'],'t0':L['t'],'t1':round(L['t']+L['d'],3),'words':[{'w':w,'t':a,'key':w in KEY,'br':False} for w,a,b in L['words']]} for L in T]
json.dump({'dur':json.load(open('total.json')),'lines':out},open('timing.json','w'),ensure_ascii=False)
print('ok')
