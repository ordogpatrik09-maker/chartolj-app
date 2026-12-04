const fs=require('fs');const D='/tmp/claude-0/i18ntools/';
const arr=require(D+'strings.json');
const done=new Set();
for(const f of fs.readdirSync(D+'trh')) if(f.endsWith('.json')) Object.keys(JSON.parse(fs.readFileSync(D+'trh/'+f,'utf8'))).forEach(k=>done.add(k));
const skip=fs.existsSync(D+'skip.json')?new Set(require(D+'skip.json')):new Set();
const max=+(process.argv[2]||15000);let n=0,out=[];
const rem=[];arr.forEach((s,i)=>{if(!done.has(s)&&!skip.has(s))rem.push(i);});
for(const i of rem){ const s=arr[i]; let k=0; const show=s.replace(/\u0001/g,()=>'{'+(k++)+'}'); out.push(i+'\t'+show); n+=s.length; if(n>max) break; }
fs.writeFileSync(D+'next.txt',out.join('\n'));
console.log('done',done.size,'remaining',rem.length,'chars',rem.reduce((a,i)=>a+arr[i].length,0),'batch',out.length);
