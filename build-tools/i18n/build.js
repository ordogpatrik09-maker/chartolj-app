const fs=require('fs');const D='/tmp/claude-0/i18ntools/';const OUT='/home/claude/chartolj-app/i18n/';
const arr=require(D+'strings.json');
const extra=fs.existsSync(D+'extra.json')?JSON.parse(fs.readFileSync(D+'extra.json','utf8')):{}; // {hu:[en,de]}
const en={},de={};let bad=0;
for(const f of fs.readdirSync(D+'tr').sort()) if(f.endsWith('.json')){
  let o; try{o=JSON.parse(fs.readFileSync(D+'tr/'+f,'utf8'));}catch(e){console.error('JSON',f,e.message);process.exit(1);}
  for(const [k,v] of Object.entries(o)){ const hu=arr[+k]; if(hu==null){console.error('noidx',f,k);bad++;continue;}
    const n=(hu.match(/\u0001/g)||[]).length;
    for(const [i,t] of [[0,v[0]],[1,v[1]]]){ if(typeof t!=='string'){console.error('type',f,k);bad++;continue;}
      for(let j=0;j<n;j++) if(!t.includes('{'+j+'}')){console.error('ph',f,k,i,j,t.slice(0,80));bad++;}
      if(/\{\d\}/.test(t)&&n===0){console.error('extra-ph',f,k,i);bad++;}
    }
    en[hu]=v[0]; de[hu]=v[1]; }
}
for(const [hu,v] of Object.entries(extra)){ en[hu]=v[0]; de[hu]=v[1]; }
fs.mkdirSync(OUT,{recursive:true});
const hdr='// Chartolj! felület-szótár — generált fájl (build: i18ntools/build.js). Kulcs: magyar forrásszöveg.\n';
fs.writeFileSync(OUT+'en.js',hdr+'window.UI_DICT = window.UI_DICT || {};\nwindow.UI_DICT.en = '+JSON.stringify(en)+';\n');
fs.writeFileSync(OUT+'de.js',hdr+'window.UI_DICT = window.UI_DICT || {};\nwindow.UI_DICT.de = '+JSON.stringify(de)+';\n');
console.log('entries',Object.keys(en).length,'bad',bad);
