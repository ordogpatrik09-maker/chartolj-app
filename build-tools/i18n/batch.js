// usage: node batch.js <maxChars>  -> prints next untranslated batch, writes next.txt
const fs=require('fs');const D='/tmp/claude-0/i18ntools/';
const arr=require(D+'strings.json');
const done=new Set();
for(const f of fs.readdirSync(D+'tr')) if(f.endsWith('.json')) Object.keys(JSON.parse(fs.readFileSync(D+'tr/'+f,'utf8'))).forEach(k=>done.add(+k));
const skip=fs.existsSync(D+'skip.json')?new Set(require(D+'skip.json')):new Set();
const max=+(process.argv[2]||15000);let n=0,out=[];
for(let i=0;i<arr.length;i++){ if(done.has(i)||skip.has(i)) continue; const s=arr[i]; let k=0; const show=s.replace(/\u0001/g,()=>'{'+(k++)+'}'); out.push(i+'\t'+show); n+=s.length; if(n>max) break; }
fs.writeFileSync(D+'next.txt',out.join('\n'));
const rem=arr.filter((s,i)=>!done.has(i)&&!skip.has(i));
console.log('done',done.size,'remaining',rem.length,'chars',rem.join('').length,'batch',out.length);
