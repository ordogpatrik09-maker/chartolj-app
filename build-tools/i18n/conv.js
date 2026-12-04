// tr/<f>.json (index-kulcs a megadott strings fájlhoz) -> trh/<f>.json (magyar kulcs)
const fs=require('fs');const D='/tmp/claude-0/i18ntools/';
const f=process.argv[2]; const sf=process.argv[3]||'strings.json';
const arr=JSON.parse(fs.readFileSync(D+sf,'utf8'));
const o=JSON.parse(fs.readFileSync(D+'tr/'+f+'.json','utf8')); const out={};
for(const [k,v] of Object.entries(o)){ const hu=arr[+k]; if(hu==null) throw new Error('noidx '+k); out[hu]=v; }
fs.writeFileSync(D+'trh/'+f+'.json',JSON.stringify(out,null,0).replace(/\],"/g,'],\n"'));
fs.unlinkSync(D+'tr/'+f+'.json'); console.log('conv',f,Object.keys(out).length);
