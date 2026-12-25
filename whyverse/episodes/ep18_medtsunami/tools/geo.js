const fs=require('fs'),T=require('topojson-client');
const w=JSON.parse(fs.readFileSync('node_modules/world-atlas/countries-50m.json')),l10=JSON.parse(fs.readFileSync('node_modules/world-atlas/land-10m.json'));
// Sutherland-Hodgman clip to a lon/lat box
function clip(r,b){const E=[[0,b[0],1],[0,b[2],-1],[1,b[1],1],[1,b[3],-1]];for(const[i,v,s]of E){const o=[];for(let k=0;k<r.length;k++){const p=r[k],q=r[(k+1)%r.length],a=(p[i]-v)*s>=0,c=(q[i]-v)*s>=0;if(a)o.push(p);if(a!==c){const t=(v-p[i])/(q[i]-p[i]);o.push([p[0]+(q[0]-p[0])*t,p[1]+(q[1]-p[1])*t]);}}r=o;if(!r.length)return r;}return r;}
const rnd=(r,d,m)=>{const o=[];for(const p of r){const q=[+p[0].toFixed(d),+p[1].toFixed(d)];const l=o[o.length-1];const k=q[0]>93&&q[0]<100&&q[1]>-1&&q[1]<8?0.03:m;if(!l||Math.hypot(l[0]-q[0],l[1]-q[1])>k)o.push(q);}return o;};
const area=r=>Math.abs(r.reduce((s,p,i)=>{const q=r[(i+1)%r.length];return s+p[0]*q[1]-q[0]*p[1];},0)/2);
const polys=g=>g.type==='Polygon'?[g.coordinates]:g.type==='MultiPolygon'?g.coordinates:[];
const MED={};for(const f of T.feature(w,w.objects.countries).features){for(const p of polys(f.geometry)){const r=rnd(clip(p[0].slice(0,-1),[-22,22,52,60]),2,0.045);if(r.length>2&&area(r)>0.004)(MED[f.properties.name]=MED[f.properties.name]||[]).push(r);}}
const IO=[];const L=T.feature(l10,l10.objects.land);for(const f of(L.features||[L]))for(const p of polys(f.geometry)){const r=rnd(clip(p[0].slice(0,-1),[46,-20,134,36]),2,0.14);if(r.length>2&&area(r)>0.02)IO.push(r);}
fs.writeFileSync(process.argv[2],'// Natural Earth outlines (public domain, via world-atlas), clipped: MED = countries around the Mediterranean (50m), IO = land around the Bay of Bengal / Sumatra (10m), lon/lat\nglobalThis.MED='+JSON.stringify(MED)+';\nglobalThis.IOL='+JSON.stringify(IO)+';\n');
console.log(Object.keys(MED).length,IO.length,fs.statSync(process.argv[2]).size);
