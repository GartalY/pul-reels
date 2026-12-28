// map outlines for film/data.js: node geo.js out.js (run where world-atlas, us-atlas and topojson-client are installed)
const fs=require('fs'),T=require('topojson-client');const rd=f=>JSON.parse(fs.readFileSync('node_modules/'+f));
const l10=rd('world-atlas/land-10m.json'),us=rd('us-atlas/states-10m.json');
function clip(r,b){const E=[[0,b[0],1],[0,b[2],-1],[1,b[1],1],[1,b[3],-1]];for(const[i,v,s]of E){const o=[];for(let k=0;k<r.length;k++){const p=r[k],q=r[(k+1)%r.length],a=(p[i]-v)*s>=0,c=(q[i]-v)*s>=0;if(a)o.push(p);if(a!==c){const t=(v-p[i])/(q[i]-p[i]);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}}r=o;if(!r.length)return r;}return r;}
const rnd=(r,d,m)=>{const o=[];for(const p of r){const q=[+p[0].toFixed(d),+p[1].toFixed(d)];const l=o[o.length-1];if(!l||Math.hypot(l[0]-q[0],l[1]-q[1])>m)o.push(q);}return o;};
const area=r=>Math.abs(r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1];},0)/2);
const polys=g=>g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
const BC=[],L=T.feature(l10,l10.objects.land);for(const f of(L.features||[L]))for(const p of polys(f.geometry)){const r=rnd(clip(p[0].slice(0,-1),[-148,45,-106,61]),2,0.03);if(r.length>2&&area(r)>0.004)BC.push(r);}
const WL=[];for(const f of(L.features||[L]))for(const p of polys(f.geometry)){const r=rnd(clip(p[0].slice(0,-1),[-128,22,-92,52]),2,0.03);if(r.length>2&&area(r)>0.004)WL.push(r);}
const box=(r)=>r.every(p=>p[0]<-130.9&&p[0]>-133.4&&p[1]>51.7&&p[1]<54.4);const HG=BC.filter(box);
const W={};for(const f of T.feature(us,us.objects.states).features)if(['California','Nevada','Oregon','Arizona','Utah','Idaho'].includes(f.properties.name))W[f.properties.name]=polys(f.geometry).map(p=>rnd(p[0].slice(0,-1),2,0.04)).filter(r=>r.length>3&&area(r)>0.004);
fs.writeFileSync(process.argv[2],'// Natural Earth land (world-atlas 10m) around British Columbia, HG = Haida Gwaii; US states (us-atlas, Census Bureau). Public domain. lon/lat\nglobalThis.BCL='+JSON.stringify(BC)+';\nglobalThis.HGL='+JSON.stringify(HG)+';\nglobalThis.WL='+JSON.stringify(WL)+';\nglobalThis.USW='+JSON.stringify(W)+';\n');console.log(BC.length,HG.length,Object.keys(W),fs.statSync(process.argv[2]).size);
