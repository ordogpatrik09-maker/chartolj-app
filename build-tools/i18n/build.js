const fs=require('fs');const D='/tmp/claude-0/i18ntools/';const OUT='/home/claude/chartolj-app/i18n/';
const en={},de={};let bad=0;
const tags=s=>(s.match(/<(\d+)>/g)||[]).sort().join(',');
for(const f of fs.readdirSync(D+'trh').sort()) if(f.endsWith('.json')){
  let o; try{o=JSON.parse(fs.readFileSync(D+'trh/'+f,'utf8'));}catch(e){console.error('JSON',f,e.message);process.exit(1);}
  for(const [hu,v] of Object.entries(o)){
    const n=(hu.match(/\u0001/g)||[]).length;
    for(const t of v){ if(typeof t!=='string'||!t){console.error('type',f,hu.slice(0,40));bad++;continue;}
      for(let j=0;j<n;j++) if(!t.includes('{'+j+'}')){console.error('ph',f,j,'|',hu.slice(0,60),'|',t.slice(0,60));bad++;}
      if(/\{\d\}/.test(t)&&n===0){console.error('extra-ph',f,hu.slice(0,50));bad++;}
      if(tags(hu)!==tags(t)){console.error('tags',f,'|',hu.slice(0,70),'|',t.slice(0,70));bad++;}
    }
    en[hu]=v[0]; de[hu]=v[1]; }
}
fs.mkdirSync(OUT,{recursive:true});
const hdr='// Chartolj! felület-szótár — generált fájl (build-tools/i18n/build.js). Kulcs: magyar forrásszöveg.\n';
fs.writeFileSync(OUT+'en.js',hdr+'window.UI_DICT = window.UI_DICT || {};\nwindow.UI_DICT.en = '+JSON.stringify(en)+';\n');
fs.writeFileSync(OUT+'de.js',hdr+'window.UI_DICT = window.UI_DICT || {};\nwindow.UI_DICT.de = '+JSON.stringify(de)+';\n');
console.log('entries',Object.keys(en).length,'bad',bad);
