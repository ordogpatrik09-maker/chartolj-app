const fs=require('fs'), acorn=require('acorn'), walk=require('acorn-walk'), parse5=require('parse5');
const file=process.argv[2]||'/home/claude/chartolj-app/index.html';
const html=fs.readFileSync(file,'utf8');
const M='\u0001';
const ACC=/[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]/;
const HUW=/(^|[^a-zA-Z])(a|az|egy|nem|van|nincs|vagy|ha|mint|meg|ki|be|fel|le|el|csak|most|itt|igen|mi|mit|hogy|mert|de|szint|napi|heti|havi|kosar|tipp|alap|ar|arak|adat|piac|nap|het|ora|perc|kezd|zar|nyit|vissza|tovabb|start|indul|lap|szam|ertek)([^a-zA-Z]|$)/i;
const isHU=s=>ACC.test(s);
const out=new Map(); // key -> {kind, ctx}
function norm(s){return s.replace(/\s+/g,' ').trim();}
function add(s,kind){ s=norm(s); if(!s) return; const plain=s.split(M).join(''); if(!isHU(plain)) return; if(!out.has(s)) out.set(s,kind); }
const ATTRS=new Set(['title','placeholder','aria-label','alt','content','label','data-tip']);
const INLINE=new Set(['strong','b','i','em','span','a','br','code','small','u','sup','sub','mark','kbd','abbr']);
function skeleton(node){
  const kids=node.childNodes||[]; if(!kids.length) return null;
  let sk='',i=0,textHas=false,inlineHas=false;
  for(const c of kids){
    if(c.nodeName==='#text'){ sk+=c.value; if(c.value.trim()) textHas=true; }
    else if(c.nodeName==='#comment') continue;
    else { if(!INLINE.has(c.nodeName)) return null; let t=''; for(const g of (c.childNodes||[])){ if(g.nodeName!=='#text') return null; t+=g.value; } if(t.trim()) inlineHas=true; sk+='<'+i+'>'+t+'</'+i+'>'; i++; }
  }
  if(!textHas||!inlineHas) return null;
  return sk.replace(/\s+/g,' ').trim();
}
function walkHtml(node){
  if(node.nodeName==='#text'){ add(node.value,'t'); return; }
  if(node.attrs) for(const a of node.attrs){ if(ATTRS.has(a.name)) add(a.value,'a'); }
  if(node.nodeName==='script'||node.nodeName==='style'||node.nodeName==='textarea') return;
  if(node.tagName){ const sk=skeleton(node); if(sk!==null){ add(sk,'r'); for(const k of node.childNodes||[]) if(k.attrs) for(const a of k.attrs){ if(ATTRS.has(a.name)) add(a.value,'a'); } return; } }
  const kids=node.childNodes||[]; for(const k of kids) walkHtml(k);
  if(node.content) walkHtml(node.content);
}
function frag(s,kind){ if(/<[a-zA-Z\/!]/.test(s)){ const f=parse5.parseFragment(s); walkHtml(f); } else add(s,kind); }
const doc=parse5.parse(html);
walkHtml(doc);
// scripts
const scripts=[]; (function find(n){ if(n.nodeName==='script'&&!(n.attrs||[]).some(a=>a.name==='src')){ const t=(n.childNodes||[]).map(c=>c.value).join(''); scripts.push(t);} (n.childNodes||[]).forEach(find); if(n.content) find(n.content);})(doc);
let errs=0;
for(const code of scripts){
  let ast; try{ ast=acorn.parse(code,{ecmaVersion:'latest',sourceType:'script',allowAwaitOutsideFunction:true}); }catch(e){ try{ast=acorn.parse(code,{ecmaVersion:'latest',sourceType:'module'});}catch(e2){errs++; continue;} }
  walk.fullAncestor(ast,(n,st,anc)=>{
    if(!((n.type==='Literal'&&typeof n.value==='string')||n.type==='TemplateLiteral')) return;
    for(const a of anc){ if(a.type==='CallExpression'&&a.callee.type==='MemberExpression'&&a.callee.object.name==='console') return; if(a.type==='Property'&&a.key===n) return; }
    if(n.type==='Literal') frag(n.value,'s'); else { const s=n.quasis.map(q=>q.value.cooked??q.value.raw).join(M); frag(s,'tl'); }
  });
}
const arr=[...out.keys()];
fs.writeFileSync(process.argv[3]||'/tmp/claude-0/i18ntools/strings.json',JSON.stringify(arr,null,1));
console.error('scripts',scripts.length,'parseErr',errs,'unique',arr.length,'chars',arr.join('').length,'patterns',arr.filter(s=>s.includes(M)).length);
